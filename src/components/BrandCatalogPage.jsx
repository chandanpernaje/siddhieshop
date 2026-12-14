import React, { useState, useEffect, useRef } from 'react';
import {
  Factory,
  Globe,
  Award,
  Zap,
  Building2,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  FileText,
  ShoppingCart
} from 'lucide-react';
import {
  lappCategories,
  eatonCategories,
  partexCategories,
  mennekesCategories,
  alliedCategories
} from '../data/brandCategories';
import { lappSeriesSubtitles, mennekesOptionLabels, resolveColorImage } from '../data/lappTechnicalData';
import { formatINR, matchesProductQuery } from '../utils/formatters';
import FilterToolbar from './FilterToolbar';
import LappPowerControlCatalog from './LappPowerControlCatalog';
import TechnicalComparisonTable from './TechnicalComparisonTable';
import SmartImage from './SmartImage';

const COLOUR_ORDER = {
  BK: 1,
  GNYE: 2,
  BU: 3,
  BN: 4,
  RD: 5,
  WH: 6,
  GY: 7,
  VT: 8,
  PK: 9,
  OG: 10,
  TR: 11,
  YE: 12,
  GN: 13,
  DBU: 14
};

const getCrossSectionValue = (item) => {
  if (item?.crossSection) {
    const val = parseFloat(String(item.crossSection).replace(',', '.'));
    if (!Number.isNaN(val)) return val;
  }
  const m = String(item?.title || '').match(/\b1\s*[Xx]\s*(\d+(?:[.,]\d+)?)/i);
  return m ? parseFloat(m[1].replace(',', '.')) : 9999;
};

const sortByColorThenSize = (items) =>
  [...items].sort((a, b) => {
    const ca = COLOUR_ORDER[String(a?.colour || '').toUpperCase()] ?? 99;
    const cb = COLOUR_ORDER[String(b?.colour || '').toUpperCase()] ?? 99;
    return ca !== cb ? ca - cb : getCrossSectionValue(a) - getCrossSectionValue(b);
  });

const unitronicSortKey = (name) => {
  const upper = String(name || '').toUpperCase();
  if (upper.includes('LIYY') && !upper.includes('TP') && !upper.includes('LIYCY')) return 1;
  if (upper.includes('LIYCY') && !upper.includes('TP')) return 2;
  if (upper.includes('LIYY') && upper.includes('TP')) return 3;
  if (upper.includes('LIYCY') && upper.includes('TP')) return 4;
  return 99;
};

export default function BrandCatalogPage({
  brandId = 'lapp',
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onSelectProduct,
  products = [],
  brandCategories
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlice, setActiveSlice] = useState('all');
  const [coreFilter, setCoreFilter] = useState('all');
  const [sizeFilter, setSizeFilter] = useState('all');
  const [pageMap, setPageMap] = useState({});
  const pendingSliceRef = useRef(null);
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    if (pendingSliceRef.current) {
      setActiveSlice(pendingSliceRef.current);
      pendingSliceRef.current = null;
    } else {
      setActiveSlice('all');
    }
    setCoreFilter('all');
    setSizeFilter('all');
    setSearchQuery('');
    setPageMap({});
  }, [brandId, activeCategory]);

  const groupPartexMarkers = (items) => {
    if (brandId !== 'partex') return items;
    const groupedMap = new Map();
    const result = [];
    items.forEach((item) => {
      const title = String(item.title || '');
      const variantMatch = title.match(/^[A-Z]+\+?\s+[\d.,]+(?:\s*\/\s*[\d.,]+)?/i);
      const profileName =
        item.manufacturerVariantName || (variantMatch?.[0] ? variantMatch[0].replace(/\s+/g, ' ') : null);
      if (!item.manufacturerMarkerSeries || !item.manufacturerMarkerCharacter || !profileName) {
        result.push(item);
        return;
      }
      const key = `${item.manufacturerFamilyTitle || item.productGroup}:${item.manufacturerMarkerSeries}:${profileName}:${
        item.manufacturerMarkerPack || ''
      }`;
      let entry = groupedMap.get(key);
      if (!entry) {
        entry = { ...item, catalogMarkerGroup: true, catalogMarkerSkuCount: 0, characters: new Set() };
        groupedMap.set(key, entry);
        result.push(entry);
      }
      entry.catalogMarkerSkuCount += 1;
      entry.characters.add(item.manufacturerMarkerCharacter);
    });
    return result.map((entry) => {
      if (!entry.catalogMarkerGroup) return entry;
      const variantTitleMatch = String(entry.title || '').match(/^[A-Z]+\+?\s+[\d.,]+(?:\s*\/\s*[\d.,]+)?/i);
      const profileLabel =
        (variantTitleMatch?.[0] ? variantTitleMatch[0].replace(/\s+/g, ' ') : null) || entry.manufacturerVariantName;
      const count = entry.characters.size;
      const { characters, ...rest } = entry;
      return {
        ...rest,
        catalogMarkerCharacterCount: count,
        catalogTitle: `${profileLabel}${entry.manufacturerMarkerPack ? ` · ${entry.manufacturerMarkerPack}` : ''} · ${count} character choices`
      };
    });
  };

  const changePage = (sectionTitle, delta, totalItems) => {
    const maxPage = Math.max(0, Math.ceil(totalItems / ITEMS_PER_PAGE) - 1);
    setPageMap((prev) => {
      const curr = prev[sectionTitle] || 0;
      const next = Math.max(0, Math.min(maxPage, curr + delta));
      return { ...prev, [sectionTitle]: next };
    });
  };

  const BRAND_META = {
    lapp: {
      makeName: 'Lapp',
      title: 'LAPP INDIA',
      logoImg: '/assets/logos/lapp_clean.png',
      primaryColor: '#FF5900',
      cardBorderHover: 'hover:border-[#FF5900] hover:ring-1 hover:ring-[#FF8C33]',
      categories: brandCategories?.lapp || lappCategories,
      catalogPdfName: 'LAPP Comprehensive Price List & Technical Catalog 2026-27',
      statsIcon: <Factory className="w-6 h-6 text-[#FF5900]" />
    },
    eaton: {
      makeName: 'Eaton',
      title: 'EATON CORPORATION',
      logoImg: '/assets/logos/eaton_clean.png',
      primaryColor: '#0065B3',
      cardBorderHover: 'hover:border-blue-400',
      categories: brandCategories?.eaton || eatonCategories,
      catalogPdfName: 'EATON Power Distribution & Switchgear Master Catalog 2026-27',
      statsIcon: <Globe className="w-8 h-8 text-[#0065B3]" />
    },
    partex: {
      makeName: 'Partex',
      title: 'PARTEX MARKING SYSTEMS',
      logoImg: '/assets/logos/partex_clean.png',
      primaryColor: '#475569',
      cardBorderHover: 'hover:border-slate-500',
      categories: brandCategories?.partex || partexCategories,
      catalogPdfName: 'PARTEX Industrial Wire & Cable Marking Systems Technical Guide',
      statsIcon: <Award className="w-8 h-8 text-slate-700" />
    },
    mennekes: {
      makeName: 'Mennekes',
      title: 'MENNEKES ELEKTROTECHNIK',
      logoImg: '/assets/logos/mennekes_clean.png',
      primaryColor: '#E11D48',
      cardBorderHover: 'hover:border-rose-400',
      categories: brandCategories?.mennekes || mennekesCategories,
      catalogPdfName: 'MENNEKES CEE Plugs, Receptacles & AMAXX Catalog 2026-27',
      statsIcon: <Zap className="w-8 h-8 text-[#E11D48]" />
    },
    allied: {
      makeName: 'Allied Products',
      title: 'SIDDHI ALLIED PRODUCTS & SERVICES',
      logoImg: '/assets/logos/allied_clean.png',
      primaryColor: '#7E22CE',
      cardBorderHover: 'hover:border-purple-400',
      categories: brandCategories?.allied || alliedCategories,
      catalogPdfName: 'Siddhi Kabel Allied Products & Infrastructure Specifications',
      statsIcon: <Building2 className="w-8 h-8 text-[#7E22CE]" />
    }
  };

  const brand = BRAND_META[brandId] || BRAND_META.lapp;
  const categories = brand.categories || [];

  const brandProducts = products.filter(
    (p) =>
      p.make.toLowerCase() === brand.makeName.toLowerCase() ||
      (brandId === 'allied' &&
        (p.make.toLowerCase().includes('allied') || p.make.toLowerCase().includes('siddhi')))
  );

  const isAllView = !activeCategory || activeCategory === 'all';
  const currentCategory = isAllView
    ? {
        id: 'all',
        name: 'All Products',
        title: `All ${brand.makeName} Products`,
        description: `Complete catalog of genuine ${brand.makeName} industrial products across all categories.`
      }
    : categories.find((c) => c.id === activeCategory) ||
      categories[0] || {
        id: 'all',
        name: 'All Products',
        title: `${brand.title} Products`,
        description: `Complete catalog of genuine ${brand.makeName} industrial products.`
      };

  const categoryProducts = brandProducts.filter((item) => {
    if (isAllView) return true;
    const targetName = (currentCategory.name || '').toLowerCase();
    const targetId = currentCategory.id || '';
    const mg = (item.makeGroup || '').toLowerCase();
    return (
      mg === targetName ||
      mg.includes(targetName) ||
      (targetId === 'power-and-control-cables' && mg.includes('power')) ||
      (targetId === 'data-communication-systems' && (mg.includes('data') || mg.includes('comm'))) ||
      (targetId === 'cable-glands-and-nuts' && (mg.includes('gland') || mg.includes('nut'))) ||
      (targetId === 'cable-protective' && (mg.includes('protect') || mg.includes('conduit'))) ||
      (targetId === 'cabinet-single-core' && (mg.includes('cabinet') || mg.includes('single'))) ||
      (targetId === 'domestic-housing-wire' &&
        (mg.includes('domestic') || mg.includes('housing') || mg.includes('infra')))
    );
  });

  const sliceKey = isAllView ? 'makeGroup' : 'productGroup';
  const sliceCounts = {};
  categoryProducts.forEach((item) => {
    const key = item[sliceKey] || item.makeGroup;
    sliceCounts[key] = (sliceCounts[key] || 0) + 1;
  });

  const orderedSliceKeys = Object.keys(sliceCounts).sort((a, b) => {
    const ua = unitronicSortKey(a);
    const ub = unitronicSortKey(b);
    return ua !== ub ? ua - ub : 0;
  });

  const slicerItems =
    orderedSliceKeys.length > 1
      ? [
          { id: 'all', label: 'All', count: categoryProducts.length },
          ...orderedSliceKeys.map((k) => ({
            id: k,
            label: (brandId === 'mennekes' && mennekesOptionLabels[String(k).toLowerCase()]) || k,
            count: sliceCounts[k]
          }))
        ]
      : [];

  const coreSet = new Set();
  const sizeSet = new Set();
  categoryProducts.forEach((item) => {
    const m = `${item.core || ''} ${item.title || ''}`.match(/\b(\d+)\s*(?:G|x|Core)\b/i);
    if (m) coreSet.add(`${m[1]} Core`);
    if (item.crossSection && item.crossSection.length <= 18) sizeSet.add(item.crossSection);
  });
  const coreOptions = Array.from(coreSet).sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  const sizeOptions = Array.from(sizeSet).slice(0, 12);

  const filteredProducts = categoryProducts.filter((item) => {
    const sliceOk = activeSlice === 'all' || (item[sliceKey] || item.makeGroup) === activeSlice;
    const queryOk = matchesProductQuery(item, searchQuery);
    const coreNum = coreFilter.replace(' Core', '');
    const coreBlob = `${item.core || ''} ${item.title || ''}`.toLowerCase();
    const coreOk = coreFilter === 'all' || new RegExp(`\\b${coreNum}\\s*(?:g|x|core)\\b`, 'i').test(coreBlob);
    const sizeOk =
      sizeFilter === 'all' ||
      (item.crossSection && item.crossSection === sizeFilter) ||
      (item.core && item.core.includes(sizeFilter));
    return sliceOk && queryOk && coreOk && sizeOk;
  });

  let sections = [];
  if (searchQuery.trim() !== '') {
    sections = [
      {
        title: `Search Results for "${searchQuery}"`,
        subtitle: `${filteredProducts.length} matching products found`,
        items: filteredProducts
      }
    ];
  } else if (isAllView) {
    const byMakeGroup = {};
    filteredProducts.forEach((item) => {
      const key = item.makeGroup;
      if (!byMakeGroup[key]) byMakeGroup[key] = [];
      byMakeGroup[key].push(item);
    });
    sections = [];
    Object.keys(byMakeGroup).forEach((mg) => {
      if (mg.toLowerCase() === 'cabinet single core') {
        const byProductGroup = {};
        byMakeGroup[mg].forEach((item) => {
          const pg = item.productGroup || mg;
          if (!byProductGroup[pg]) byProductGroup[pg] = [];
          byProductGroup[pg].push(item);
        });
        Object.keys(byProductGroup).forEach((pg) => {
          sections.push({
            title: pg,
            subtitle: lappSeriesSubtitles[pg] || `${byProductGroup[pg].length} verified products`,
            items: sortByColorThenSize(byProductGroup[pg]),
            targetCategoryId: 'cabinet-single-core',
            targetSlice: pg
          });
        });
      } else {
        sections.push({
          title: mg,
          subtitle: `${byMakeGroup[mg].length} verified products`,
          items: byMakeGroup[mg]
        });
      }
    });
  } else {
    const byProductGroup = {};
    filteredProducts.forEach((item) => {
      const key = item.productGroup || item.makeGroup;
      if (!byProductGroup[key]) byProductGroup[key] = [];
      byProductGroup[key].push(item);
    });
    sections = Object.keys(byProductGroup).map((pg) => {
      const isSingleCore =
        pg.toUpperCase().includes('UNIPLUS') ||
        (byProductGroup[pg][0]?.makeGroup || '').toLowerCase() === 'cabinet single core';
      return {
        title: pg,
        subtitle: lappSeriesSubtitles[pg] || `${byProductGroup[pg].length} items in ${pg} series`,
        items: isSingleCore ? sortByColorThenSize(byProductGroup[pg]) : byProductGroup[pg]
      };
    });
  }

  const showPowerControlView =
    brandId === 'lapp' &&
    ((!isAllView && currentCategory.id === 'power-and-control-cables') ||
      (isAllView && activeSlice.toLowerCase() === 'power and control cables'));

  return (
    <div className="w-full bg-[#FAF8F5] py-3.5 px-3 sm:px-6 md:px-8">
      <div className="w-full flex flex-col lg:flex-row gap-4 items-start">
        <aside
          className="w-full lg:w-56 xl:w-60 shrink-0 bg-white border rounded-xl p-3 sm:p-4 shadow-2xs space-y-3 lg:sticky lg:top-20"
          style={{ borderColor: `${brand.primaryColor}35` }}
        >
          <div className="space-y-3">
            <div
              className="border-b pb-2.5 flex items-center justify-between"
              style={{ borderBottomColor: `${brand.primaryColor}20` }}
            >
              <div>
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Products</h3>
                <p className="text-xs font-bold" style={{ color: brand.primaryColor }}>
                  {brand.makeName} Catalogue
                </p>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-slate-700">
                {brandProducts.length} Items
              </span>
            </div>

            <nav className="space-y-1">
              <button
                type="button"
                onClick={() => onSelectCategory(null)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-all duration-150 cursor-pointer ${
                  isAllView ? 'text-white shadow-2xs font-bold' : 'text-slate-700 hover:bg-gray-50'
                }`}
                style={isAllView ? { backgroundColor: brand.primaryColor } : {}}
              >
                <span>All {brand.makeName} Products</span>
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ml-1 ${isAllView ? 'text-white' : 'text-gray-400'}`} />
              </button>

              {categories.map((cat) => {
                const active = !isAllView && activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-all duration-150 cursor-pointer ${
                      active ? 'text-white shadow-2xs font-bold' : 'text-slate-700 hover:bg-gray-50'
                    }`}
                    style={active ? { backgroundColor: brand.primaryColor } : {}}
                  >
                    <span>{cat.name}</span>
                    <ChevronRight className={`w-3.5 h-3.5 shrink-0 ml-1 ${active ? 'text-white' : 'text-gray-400'}`} />
                  </button>
                );
              })}
            </nav>

            <div
              className="border rounded-xl p-3 text-center space-y-1.5 mt-4"
              style={{
                backgroundColor: `${brand.primaryColor}0D`,
                borderColor: `${brand.primaryColor}30`
              }}
            >
              <FileText className="w-5 h-5 mx-auto" style={{ color: brand.primaryColor }} />
              <p className="text-[11px] font-bold text-slate-800">{brand.makeName} Price List</p>
              <button
                type="button"
                onClick={() => alert(`Downloading Siddhi Kabel - ${brand.catalogPdfName}...`)}
                className="w-full text-center py-1.5 px-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-md text-[10.5px] font-bold text-slate-700 shadow-2xs transition-colors cursor-pointer"
              >
                Download PDF
              </button>
            </div>
          </div>
        </aside>

        <main className="w-full lg:w-auto flex-1 min-w-0 space-y-4">
          {showPowerControlView ? (
            <LappPowerControlCatalog
              products={brandProducts.filter((p) => (p.makeGroup || '').toLowerCase().includes('power'))}
              logoImg={brand.logoImg}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ) : (
            <>
              <FilterToolbar
                badge={brand.makeName}
                logoImg={brand.logoImg}
                title={currentCategory.title}
                subtitle={currentCategory.description}
                slicerLabel={brandId === 'mennekes' ? 'Product options' : 'Series'}
                accentColor={brand.primaryColor}
                slicerItems={slicerItems}
                activeSlice={activeSlice}
                onSelectSlice={setActiveSlice}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                coreFilter={coreFilter}
                setCoreFilter={setCoreFilter}
                coreOptions={coreOptions}
                sizeFilter={sizeFilter}
                setSizeFilter={setSizeFilter}
                sizeOptions={sizeOptions}
                totalShown={filteredProducts.length}
                totalCount={categoryProducts.length}
                onReset={() => {
                  setSearchQuery('');
                  setActiveSlice('all');
                  setCoreFilter('all');
                  setSizeFilter('all');
                }}
              />

              {sections.length > 0 ? (
                sections.map((section, sIdx) => {
                  const displayItems = searchQuery.trim() === '' ? groupPartexMarkers(section.items) : section.items;
                  const isMarkerGrouped = displayItems.length !== section.items.length;
                  const sectionSubtitle = isMarkerGrouped
                    ? `${displayItems.length} product sheets · ${section.items.length} SKUs`
                    : section.subtitle;

                  let visibleItems = displayItems;
                  if (isAllView && searchQuery.trim() === '') {
                    const sorted = [...displayItems].sort(
                      (a, b) => unitronicSortKey(a.productGroup) - unitronicSortKey(b.productGroup)
                    );
                    const picked = [];
                    const seenGroups = new Set();
                    for (const entry of sorted) {
                      const pg = entry.productGroup || '';
                      if (!seenGroups.has(pg)) {
                        seenGroups.add(pg);
                        picked.push(entry);
                        if (picked.length >= 5) break;
                      }
                    }
                    if (picked.length < 5) {
                      for (const entry of sorted) {
                        if (!picked.includes(entry)) {
                          picked.push(entry);
                          if (picked.length >= 5) break;
                        }
                      }
                    }
                    visibleItems = picked;
                  } else {
                    const total = displayItems.length;
                    const maxPage = Math.max(0, Math.ceil(total / ITEMS_PER_PAGE) - 1);
                    const offset = Math.min(pageMap[section.title] || 0, maxPage) * ITEMS_PER_PAGE;
                    visibleItems = displayItems.slice(offset, offset + ITEMS_PER_PAGE);
                  }

                  const total = displayItems.length;
                  const maxPage = Math.max(0, Math.ceil(total / ITEMS_PER_PAGE) - 1);
                  const currentPage = Math.min(pageMap[section.title] || 0, maxPage);
                  const offsetStart = currentPage * ITEMS_PER_PAGE;

                  return (
                    <div key={sIdx} className="space-y-2.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 pb-1.5 pt-1 gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-4 rounded-full" style={{ backgroundColor: brand.primaryColor }} />
                          <h3 className="text-sm font-black text-slate-900 tracking-tight">{section.title}</h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-gray-200 shrink-0">
                            {isAllView && searchQuery.trim() === ''
                              ? `${Math.min(5, total)} of ${total} ${isMarkerGrouped ? 'Product Sheets' : 'Products'}`
                              : `${offsetStart + 1}-${Math.min(offsetStart + ITEMS_PER_PAGE, total)} of ${total} ${
                                  isMarkerGrouped ? 'Product Sheets' : 'Items'
                                }`}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          {sectionSubtitle && (
                            <span className="text-[11.5px] font-semibold text-slate-500 hidden md:inline">
                              • {sectionSubtitle}
                            </span>
                          )}
                          {(!isAllView || searchQuery.trim() !== '') && total > ITEMS_PER_PAGE && (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={currentPage === 0}
                                onClick={() => changePage(section.title, -1, total)}
                                className="w-6 h-6 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-[#ff6600] hover:text-white hover:border-[#ff6600] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                                title="Previous 5"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={currentPage >= maxPage}
                                onClick={() => changePage(section.title, 1, total)}
                                className="w-6 h-6 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-[#ff6600] hover:text-white hover:border-[#ff6600] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                                title="Next 5"
                              >
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                          {isAllView && total > 5 && (
                            <button
                              type="button"
                              onClick={() => {
                                if (section.targetCategoryId) {
                                  if (section.targetSlice) pendingSliceRef.current = section.targetSlice;
                                  onSelectCategory(section.targetCategoryId);
                                  return;
                                }
                                const matchedCat = categories.find(
                                  (c) =>
                                    c.name.toLowerCase() === section.title.toLowerCase() ||
                                    c.id.toLowerCase() === section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                                );
                                if (matchedCat) onSelectCategory(matchedCat.id);
                                else setActiveSlice(section.title);
                              }}
                              className="flex items-center gap-1.5 text-xs font-bold transition-all px-2.5 py-1 rounded-md cursor-pointer group shadow-2xs hover:opacity-90"
                              style={{ backgroundColor: `${brand.primaryColor}15`, color: brand.primaryColor }}
                              title={`View all ${total} ${section.title} products`}
                            >
                              <span>View More</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                        {visibleItems.map((item) => {
                          const netPrice = item.listPrice * (1 - (item.discount ?? 0) / 100);
                          const upperDesc = `${item.productGroup || ''} ${item.title || ''}`.toUpperCase();
                          const upperColour = (item.colour || '').toUpperCase();
                          const noSpace = upperDesc.replace(/\s+/g, '');
                          const isMennekes = (item.make || '').toLowerCase() === 'mennekes';
                          const cardImage =
                            resolveColorImage(item) ||
                            (noSpace.includes('100I')
                              ? '/assets/products/100I.webp'
                              : noSpace.includes('CLASSIC110SY')
                                ? '/assets/products/lapp_classic_110_sy_reference.png'
                                : noSpace.includes('CLASSIC110CY')
                                  ? '/assets/products/lapp_classic_110_cy_reference.png'
                                  : upperDesc.includes('LIYCY') && upperDesc.includes('TP')
                                    ? '/assets/products/unitronic_liycy_tp_reference.png'
                                    : upperDesc.includes('LIYY') && upperDesc.includes('TP')
                                      ? '/assets/products/unitronic_liyy_tp_reference.png'
                                      : upperDesc.includes('LIYCY')
                                        ? '/assets/products/unitronic_liycy_reference.png'
                                        : upperDesc.includes('LIYY')
                                          ? '/assets/products/unitronic_liyy_reference.png'
                                          : upperDesc.includes('SILVYN') && (upperColour === 'GY' || upperColour === 'GR')
                                            ? '/assets/products/silvyn_rill_gy.png'
                                            : upperDesc.includes('SILVYN')
                                              ? '/assets/products/silvyn_rill_bk.png'
                                              : item.image || '/assets/products/lapp_1.png');

                          return (
                            <div
                              key={item.id}
                              onClick={() => onSelectProduct(item)}
                              className={`bg-white border border-gray-200 hover:border-gray-300 rounded-xl overflow-hidden shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between group cursor-pointer ${brand.cardBorderHover}`}
                            >
                              <div className="w-full h-36 sm:h-40 bg-white relative overflow-hidden border-b border-gray-100 flex items-center justify-center p-3">
                                <SmartImage
                                  src={cardImage}
                                  fallbackSrc={item.imageSource}
                                  alt={item.catalogTitle || item.title}
                                  className="max-h-full max-w-full object-contain block mx-auto group-hover:scale-105 transition-transform duration-200"
                                />
                                <div className="absolute top-2 left-2 flex flex-col gap-0.5 z-10">
                                  {item.catalogMarkerCharacterCount > 0 && (
                                    <span className="px-1.5 py-0.5 bg-indigo-600 text-white text-[9.5px] font-black rounded shadow-2xs">
                                      {item.catalogMarkerCharacterCount} choices
                                    </span>
                                  )}
                                  {item.discount > 0 && (
                                    <span className="px-1.5 py-0.5 bg-emerald-600 text-white text-[9.5px] font-black rounded shadow-2xs">
                                      {item.discount}% OFF
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="p-3 flex flex-col grow justify-between space-y-2">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-[10.5px] text-slate-500 font-medium border-b border-gray-100 pb-1 mb-1">
                                    <span>
                                      {item.catalogMarkerGroup ? 'Profile:' : 'Part:'}{' '}
                                      <strong className="text-slate-900 font-mono font-bold">
                                        {item.catalogMarkerGroup ? item.manufacturerVariantName : item.partNo}
                                      </strong>
                                    </span>
                                    <span>
                                      MOQ: <strong className="text-slate-900 font-bold">{item.moq}</strong>
                                    </span>
                                  </div>
                                  <h4
                                    className={`${
                                      isMennekes || item.catalogMarkerGroup
                                        ? 'text-[10px] sm:text-[10.5px] whitespace-normal break-words'
                                        : 'text-[9.5px] sm:text-[10px] whitespace-nowrap truncate'
                                    } font-bold text-slate-900 group-hover:text-red-700 transition-colors leading-snug`}
                                    title={item.catalogTitle || item.title}
                                  >
                                    {item.catalogTitle || item.title}
                                  </h4>
                                  {isMennekes && item.description && (
                                    <p className="text-[9.5px] sm:text-[10px] leading-snug text-slate-600 break-words">
                                      {item.description}
                                    </p>
                                  )}
                                </div>

                                <div className="pt-2 border-t border-gray-100 space-y-2">
                                  <div className="flex items-baseline justify-between">
                                    <div>
                                      {item.priceOnRequest || item.listPrice <= 0 ? (
                                        <span className="text-xs font-extrabold text-slate-700">Price on Request</span>
                                      ) : (
                                        <>
                                          <span className="text-sm sm:text-[15px] font-black text-slate-950 font-mono">
                                            {formatINR(netPrice)}
                                          </span>
                                          {item.discount > 0 && (
                                            <span className="text-[10px] text-slate-400 line-through ml-1.5 font-medium font-mono">
                                              {formatINR(item.listPrice)}
                                            </span>
                                          )}
                                        </>
                                      )}
                                    </div>
                                  </div>
                                  <div>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (item.catalogMarkerGroup) onSelectProduct(item);
                                        else onAddToCart(item, item.moq || 1);
                                      }}
                                      className="w-full py-2 px-3 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs hover:opacity-95 cursor-pointer active:scale-98"
                                      style={{ backgroundColor: brand.primaryColor }}
                                    >
                                      <ShoppingCart className="w-3.5 h-3.5" />
                                      <span>{item.catalogMarkerGroup ? 'Choose Character' : 'Add to Cart'}</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center space-y-3">
                  <FileText className="w-10 h-10 text-gray-300 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-800">
                    No products found matching &quot;{searchQuery}&quot;
                  </h4>
                  <p className="text-xs text-slate-500">
                    Try searching with a different keyword or select another category from the sidebar.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Clear Filter
                  </button>
                </div>
              )}

              {!isAllView && sections.length > 0 && (
                <TechnicalComparisonTable
                  categoryId={currentCategory.id}
                  categoryTitle={currentCategory.title}
                  productSections={sections}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
