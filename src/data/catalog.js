import qpCatalog from './qpCatalog.json';
import mennekesDetails from './mennekesDetails.json';
import partexFamilies from './partexFamilies.json';
import partexProductMap from './partexProductMap.json';
import { curatedExtraProducts, excludedPartNos } from './defaults';

export const isExcludedProduct = (product) => excludedPartNos.has(String(product?.partNo || ''));

const filteredQp = qpCatalog.filter((item) => !isExcludedProduct(item));
const qpPartSet = new Set(filteredQp.map((item) => item.partNo));
const enrichedBrands = new Set(['lapp', 'partex', 'mennekes']);

const enrichedQp = filteredQp.map((item) => {
  const makeLower = (item.make || '').toLowerCase();

  if (makeLower === 'partex') {
    const mapEntry = partexProductMap[item.partNo];
    const isMarker = String(item.makeGroup || '').toLowerCase().includes('marker');
    const seriesMatch =
      String(mapEntry?.variantName || '').match(/^([A-Z]+\+?)-?\d/i) ||
      String(item.title || '').match(/^([A-Z]+\+?)\s+\d+(?:\s*\/\s*\d+)?\s+(?:CUT|PROFILE)\b/i);
    const markerSeries = isMarker ? seriesMatch?.[1]?.toUpperCase() : null;
    const rawTitle = String(item.title || '');
    const packMatch = isMarker ? rawTitle.match(/\b([A-Z]+\/\s*\d+(?:\s*[x×]\s*\d+)?)\s*$/i) : null;
    const cleanTitle = rawTitle.replace(/\s+[A-Z]+\/\s*\d+(?:\s*[x×]\s*\d+)?\s*$/i, '').trim();
    const charMatch = isMarker
      ? cleanTitle.match(/:\s*([^:]+)\s*$/) ||
        cleanTitle.match(/\bCUT\b\s+(?:(?:YELLOW|WHITE|BLACK|RED|BLUE|GREEN|BROWN|GREY|GRAY|ORANGE|VIOLET|PINK)\s+)?(.+?)\s*$/i)
      : null;
    const markerChar = charMatch?.[1]?.trim();
    const markerMeta = {
      ...(markerSeries ? { manufacturerMarkerSeries: markerSeries } : {}),
      ...(markerChar ? { manufacturerMarkerCharacter: markerChar } : {}),
      ...(packMatch?.[1] ? { manufacturerMarkerPack: packMatch[1].replace(/\s+/g, '').toUpperCase() } : {})
    };

    if (!mapEntry) {
      return markerSeries ? { ...item, ...markerMeta, productGroup: `${markerSeries} Markers` } : item;
    }

    const family = partexFamilies[mapEntry.categoryId];
    if (!family) {
      return item;
    }

    const variantSpecs = mapEntry.variantName ? family.variants?.[mapEntry.variantName] : null;
    const familyDesc = family.description || item.description;
    const upperPartNo = String(item.partNo || '').toUpperCase();
    let variantGroup = null;

    if (mapEntry.categoryId === '0aw') {
      if (/-(?:BK|WE)510-/.test(upperPartNo)) variantGroup = 'Series 510';
      else if (/-WE150-/.test(upperPartNo)) variantGroup = 'Series 150';
      else if (/FTIM/.test(upperPartNo)) variantGroup = 'FTI-M';
      else if (/-PR8-/.test(upperPartNo)) variantGroup = 'PR8';
      else if (/-PX6-/.test(upperPartNo)) variantGroup = 'PX6';
      else if (/-DR$/.test(upperPartNo)) variantGroup = 'DR';
    } else if (mapEntry.categoryId === '08u') {
      variantGroup = 'MK10-EOS2';
    } else if (mapEntry.categoryId === '08v') {
      variantGroup = 'MK10-EOS5';
    }

    const isRibbon = mapEntry.categoryId === '0aw';
    const resolvedGroup = isRibbon
      ? 'Ribbons'
      : markerSeries
        ? `${markerSeries} - ${family.title}`
        : variantGroup
          ? `${family.title} - ${variantGroup}`
          : family.title;

    return {
      ...item,
      ...markerMeta,
      ...(isRibbon ? { makeGroup: 'Marking Machines' } : {}),
      productGroup: resolvedGroup,
      manufacturerCategoryId: mapEntry.categoryId,
      manufacturerFamilyTitle: family.title,
      ...(variantGroup ? { manufacturerVariantGroup: variantGroup } : {}),
      ...(mapEntry.variantName ? { manufacturerVariantName: mapEntry.variantName } : {}),
      ...(familyDesc ? { description: familyDesc, subtitle: familyDesc } : {}),
      ...(family.features?.length ? { features: family.features } : {}),
      image: family.image || item.image,
      images: family.image ? [family.image] : item.images,
      manufacturerSourceUrl: family.sourceUrl,
      specs: { ...item.specs, ...family.specs, ...(variantSpecs || {}) }
    };
  }

  if (makeLower !== 'mennekes') return item;

  const detail = mennekesDetails[item.partNo];
  if (!detail) return item;

  const rawDesc = detail.description || '';
  const detailTitle = detail.title?.trim() || '';
  const cleanDesc = rawDesc
    .slice(rawDesc.toLowerCase().startsWith(detailTitle.toLowerCase()) ? detailTitle.length : 0)
    .replace(/^[\s?–—-]+/, '')
    .replace(/\?/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const cleanFeatures = Array.isArray(detail.features)
    ? detail.features.filter((f) => !/^(My list\b|Please enter\b|The list name\b)/i.test(f.trim()))
    : item.features;

  return {
    ...item,
    ...detail,
    ...(cleanDesc ? { description: cleanDesc } : {}),
    ...(cleanFeatures ? { features: cleanFeatures } : {}),
    subtitle: cleanDesc || item.subtitle,
    image: detail.image || item.image,
    images: detail.image ? [detail.image] : item.images,
    specs: { ...item.specs, ...detail.specs }
  };
});

export const masterCatalog = [
  ...enrichedQp,
  ...curatedExtraProducts.filter((item) => !qpPartSet.has(item.partNo) && !enrichedBrands.has((item.make || '').toLowerCase()))
].filter((item) => !isExcludedProduct(item));
