import React, { useState, useEffect } from 'react';
import { ChevronRight, AlertTriangle, ShoppingCart, Info } from 'lucide-react';
import {
  lappDetailDescriptions,
  silvynRillSpecs,
  silvynKlickMSpecs,
  skintopMetricSpecs,
  skintopPgSpecs,
  skintopLocknutMetricSpecs,
  skintopLocknutPgSpecs,
  resolveColorImage,
  synthesizeLappCable
} from '../data/lappTechnicalData';
import { formatINR } from '../utils/formatters';
import SmartImage from './SmartImage';

const COLOUR_SWATCHES = {
  BK: { name: 'Black', bg: '#1e293b' },
  BLACK: { name: 'Black', bg: '#1e293b' },
  RD: { name: 'Red', bg: '#dc2626' },
  RED: { name: 'Red', bg: '#dc2626' },
  BN: { name: 'Brown', bg: '#78350f' },
  BROWN: { name: 'Brown', bg: '#78350f' },
  BU: { name: 'Blue', bg: '#2563eb' },
  BLUE: { name: 'Blue', bg: '#2563eb' },
  GNYE: { name: 'Yellow/Green', bg: 'linear-gradient(135deg, #22c55e 50%, #eab308 50%)' },
  WH: { name: 'White', bg: '#f8fafc' },
  WHITE: { name: 'White', bg: '#f8fafc' },
  OG: { name: 'Orange', bg: '#f97316' },
  ORANGE: { name: 'Orange', bg: '#f97316' },
  VT: { name: 'Violet', bg: '#7c3aed' },
  VIOLET: { name: 'Violet', bg: '#7c3aed' },
  PK: { name: 'Pink', bg: '#ec4899' },
  PINK: { name: 'Pink', bg: '#ec4899' },
  YE: { name: 'Yellow', bg: '#eab308' },
  YL: { name: 'Yellow', bg: '#eab308' },
  YELLOW: { name: 'Yellow', bg: '#eab308' },
  GN: { name: 'Green', bg: '#16a34a' },
  GREEN: { name: 'Green', bg: '#16a34a' },
  DBU: { name: 'Dark Blue', bg: '#1e3a8a' },
  TR: { name: 'Transparent', bg: 'linear-gradient(135deg, #f8fafc 45%, #cbd5e1 55%)' },
  TRANSPARENT: { name: 'Transparent', bg: 'linear-gradient(135deg, #f8fafc 45%, #cbd5e1 55%)' },
  LGY: { name: 'Light Grey', bg: '#cbd5e1' },
  SGY: { name: 'Silver Grey', bg: '#94a3b8' },
  GY: { name: 'Grey', bg: '#64748b' },
  GR: { name: 'Grey', bg: '#64748b' },
  GREY: { name: 'Grey', bg: '#64748b' }
};

const COLOUR_PRIORITY = {
  GNYE: 1,
  BK: 2, BLACK: 2,
  BU: 3, BLUE: 3,
  BN: 4, BROWN: 4,
  RD: 5, RED: 5,
  WH: 6, WHITE: 6,
  GY: 7, GR: 7, GREY: 7,
  SGY: 8, LGY: 9,
  VT: 10, VIOLET: 10,
  PK: 11, PINK: 11,
  OG: 12, OR: 12, ORANGE: 12,
  TR: 13, TRANSPARENT: 13,
  YE: 14, YL: 14, YELLOW: 14,
  GN: 15, GREEN: 15,
  DBU: 16, 'DARK BLUE': 16
};

export default function ProductDetailPage({ product, products = [], onAddToCart, onBuyNow, onBackToCatalog }) {
  if (!product) return null;

  const makeLower = (product.make || '').toLowerCase();
  const makeGroupLower = (product.makeGroup || '').toLowerCase();
  const isMennekes = makeLower === 'mennekes';
  const isLappPower = makeLower === 'lapp' && makeGroupLower.includes('power');
  const isLappData = makeLower === 'lapp' && makeGroupLower.includes('data');
  const isCableFamily = isLappPower || isLappData;
  const isPartexMarker = makeLower === 'partex' && Boolean(product.manufacturerMarkerSeries);

  const familyKeyOf = (item) => {
    const mk = String(item?.make || '').toLowerCase();
    if (mk === 'partex') {
      if (item.manufacturerMarkerSeries) {
        return `partex:marker:${item.manufacturerFamilyTitle || item.productGroup || ''}:${item.manufacturerMarkerSeries}:${
          item.manufacturerMarkerPack || ''
        }`;
      }
      if (item.manufacturerCategoryId) {
        return `partex:${item.manufacturerCategoryId}:${item.manufacturerVariantGroup || ''}`;
      }
      const prefix = String(item.partNo || '').toUpperCase().match(/^[A-Z0-9+]+/)?.[0] || '';
      return `partex:${item.makeGroup || ''}:${item.productGroup || ''}:${prefix}`;
    }
    return `${mk}:${item.productGroup || ''}`.toLowerCase();
  };

  const currentFamilyKey = familyKeyOf(product);
  const familyProducts = products.filter((p) => familyKeyOf(p) === currentFamilyKey);

  const extractCores = (item) => {
    const text = String(item?.core || item?.title || '');
    const pairMatch = text.match(/(?:^|\s)(\d+\s*[Xx]\s*2)(?:\s|$)/);
    if (isLappData && pairMatch) return pairMatch[1].replace(/\s+/g, '').toUpperCase();
    const coreMatch = text.match(/(?:^|\s)(\d+)\s*[GX]/i) || String(item?.core || '').match(/^(\d+)/);
    return coreMatch ? String(parseInt(coreMatch[1], 10)) : null;
  };

  const extractCrossSection = (item) => {
    const cs = String(item?.crossSection || '').replace(/\s*Sqmm/i, '').replace(',', '.').trim();
    if (cs && !Number.isNaN(parseFloat(cs))) return String(parseFloat(cs));
    const m = String(item?.core || item?.title || '').match(/[GX]\s*(\d+(?:[.,]\d+)?)/i);
    return m ? String(parseFloat(m[1].replace(',', '.'))) : null;
  };

  const extractSizeOption = (item) => {
    if (isMennekes) {
      const sp = item?.specs || {};
      const summary = [sp.Ampere, sp.Poles, sp.Voltage, sp['Protection type']].filter(Boolean).join(' · ');
      if (summary) return summary;
    }
    if ((item?.make || '').toLowerCase() === 'partex') {
      if (item.manufacturerVariantName) return String(item.manufacturerVariantName).trim();
      if (item.crossSection) return String(item.crossSection).trim();
      if (item.manufacturerMarkerSeries) {
        const m = String(item.title || '').match(/^[A-Z]+\+?\s+([\d.,]+\s*\/\s*[\d.,]+)/i);
        if (m) return `${item.manufacturerMarkerSeries} ${m[1].replace(/\s+/g, '')}`;
      }
      if (item.manufacturerCategoryId === '0aw') {
        const m = String(item.core || '').match(/([\d.,]+)\s*mm/i);
        if (m) return `${m[1].replace(',', '.')} mm`;
      }
      const titleStr = String(item.title || '');
      const dims = titleStr.match(/([\d.,]+)\s*[x×]\s*([\d.,]+)\s*mm/i);
      const dimsLabel = dims ? `${dims[1].replace(',', '.')} × ${dims[2].replace(',', '.')} mm` : '';
      const materialLabel = titleStr.match(/\b(PAPER|POLY(?:ESTER)?|PVC|VINYL)(?:\s+MT\d+)?\b/i)?.[0]?.toLowerCase();
      const packLabels = Array.from(
        titleStr.matchAll(/\b\d+\s*(?:pcs?|sheets?|rolls?)\s*\/\s*[a-z]+|\b\d+\s*x\s*\d+\s*sheets?\/pack/gi),
        (match) => match[0].replace(/\s+/g, ' ').trim().toLowerCase()
      );
      return [dimsLabel, materialLabel, ...packLabels].filter(Boolean).join(' · ') || null;
    }
    if (item?.crossSection) return String(item.crossSection).trim();
    const t = String(item?.title || '').trim();
    const pg = String(item?.productGroup || '').trim();
    if (pg.toUpperCase().includes('SILVYN') && pg.toUpperCase().includes('RILL')) {
      const m = t.match(/PA\s*6\s+(\d+)\s*\/\s*([\d.,]+)\s*[x×]\s*([\d.,]+)/i);
      if (m) return `${m[1]} / ${m[2]}×${m[3]}`;
    }
    if (pg.toUpperCase().includes('SKINTOP') && pg.toUpperCase().includes('PG')) {
      const m = t.match(/\bPG\s*([\d.,]+)/i);
      if (m) return `PG ${m[1]}`;
    }
    if (pg.toUpperCase().includes('SKINTOP') && !pg.toUpperCase().includes('PG')) {
      const m = t.match(/\b(\d+)\s*x\s*([\d.,]+)/i);
      if (m) return `M${m[1]} × ${m[2]}`;
    }
    const cleanPg = pg.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    let label = t;
    if (pg && t.toLowerCase().startsWith(pg.toLowerCase())) label = t.slice(pg.length).trim();
    else if (cleanPg && t.toLowerCase().startsWith(cleanPg.toLowerCase())) label = t.slice(cleanPg.length).trim();
    const cStr = String(item?.colour || '').trim();
    if (cStr && label.toLowerCase().endsWith(` ${cStr.toLowerCase()}`)) {
      label = label.slice(0, label.length - cStr.length - 1).trim();
    }
    label = label
      .replace(/\s+RAL\s*\d+.*$/i, '')
      .replace(/\s+(LGY|SGY|DBU|GNYE|BK|GY|GR|BU|RD|GN|BN|YL|WH|OG|VT|TR|SL|BL|YE|OR|PK)\b.*$/i, '')
      .replace(/^1\s*[Xx]\s*/, '')
      .trim();
    return label || null;
  };

  const extractColourOption = (item) => {
    const col = String(item?.colour || '').trim();
    if (col) return col;
    const t = String(item?.title || '');
    if ((item?.make || '').toLowerCase() === 'partex') {
      const m = t.match(/\b(BLACK|WHITE|BLUE|GREEN|RED|BROWN|GREY|GRAY|YELLOW|ORANGE|VIOLET|PINK|SILVER)\b/i);
      if (m) return m[0].toUpperCase();
    }
    const m = t.match(/\b(LGY|SGY|DBU|GNYE|BK|GY|GR|BU|RD|GN|BN|YL|WH|OG|VT|PK)\b/i);
    return m ? m[1].toUpperCase() : null;
  };

  const markerCharChoices = (sizeVal, colourVal) =>
    Array.from(
      new Set(
        familyProducts
          .filter((p) => (!sizeVal || extractSizeOption(p) === sizeVal) && (!colourVal || extractColourOption(p) === colourVal))
          .map((p) => p.manufacturerMarkerCharacter)
          .filter(Boolean)
      )
    );

  const formatMarkerSymbol = (val) =>
    ({ DOT: 'DOT (.)', '.': 'DOT (.)', COLON: 'COLON (:)', ':': 'COLON (:)', EARTH: 'EARTH SYMBOL' }[val] || val);

  const sortInt = (a, b) => parseInt(a, 10) - parseInt(b, 10);
  const coreCandidates = isCableFamily ? Array.from(new Set(familyProducts.map(extractCores).filter(Boolean))).sort(sortInt) : [];
  const sizeCandidates = isCableFamily
    ? Array.from(new Set(familyProducts.map(extractCrossSection).filter(Boolean))).sort((a, b) => Number(a) - Number(b))
    : [];

  const availableCores = coreCandidates.length > 0 ? coreCandidates : ['2', '3', '4', '5', '7'];
  const availableSizes =
    sizeCandidates.length > 0
      ? sizeCandidates
      : product.sizes && product.sizes.length > 0
        ? product.sizes.map((s) => s.replace(/\s*Sqmm/i, ''))
        : ['0.5', '0.75', '1.0', '1.5', '2.5', '4.0', '6.0'];

  const sortSizeLabel = (a, b) => {
    const na = parseFloat((String(a).match(/^\s*(?:M|PG\s*)?([\d.,]+)/i)?.[1] || '').replace(',', '.'));
    const nb = parseFloat((String(b).match(/^\s*(?:M|PG\s*)?([\d.,]+)/i)?.[1] || '').replace(',', '.'));
    return !Number.isNaN(na) && !Number.isNaN(nb) ? na - nb : String(a).localeCompare(String(b));
  };

  const sortColourLabel = (a, b) => {
    const pa = COLOUR_PRIORITY[String(a).toUpperCase()] ?? 999;
    const pb = COLOUR_PRIORITY[String(b).toUpperCase()] ?? 999;
    return pa !== pb ? pa - pb : String(a).localeCompare(String(b));
  };

  const allVariantSizes = isCableFamily
    ? []
    : Array.from(new Set(familyProducts.map(extractSizeOption).filter(Boolean))).sort(sortSizeLabel);
  const allVariantColours = isCableFamily
    ? []
    : Array.from(new Set(familyProducts.map(extractColourOption).filter(Boolean))).sort(sortColourLabel);

  const initialCore = extractCores(product) || availableCores[0];
  const initialSize = extractCrossSection(product) || availableSizes[0];
  const initialVariantSize = extractSizeOption(product) || allVariantSizes[0] || '';
  const initialVariantColour = extractColourOption(product) || allVariantColours[0] || '';
  const initialMarkerChar = product.manufacturerMarkerCharacter || '';
  const initialPe =
    (product.protective || '').toUpperCase() === 'G' || /\d+\s*G/i.test(product.core || product.title || '') ? 'G' : 'X';

  const [selectedCore, setSelectedCore] = useState(initialCore);
  const [selectedCrossSection, setSelectedCrossSection] = useState(initialSize);
  const [selectedPe, setSelectedPe] = useState(initialPe);
  const [cableFilterBias, setCableFilterBias] = useState(null);
  const [selectedVariantSize, setSelectedVariantSize] = useState(initialVariantSize);
  const [selectedVariantColour, setSelectedVariantColour] = useState(initialVariantColour);
  const [selectedMarkerChar, setSelectedMarkerChar] = useState(initialMarkerChar);
  const [variantBias, setVariantBias] = useState(null);
  const [userChangedVariant, setUserChangedVariant] = useState(false);
  const [quantity, setQuantity] = useState(product.moq || 10);
  const [activeThumbIdx, setActiveThumbIdx] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ transform: 'scale(1)', transformOrigin: 'center center' });

  useEffect(() => {
    setSelectedCore(initialCore);
    setSelectedCrossSection(initialSize);
    setSelectedPe(initialPe);
    setCableFilterBias(null);
    setSelectedVariantSize(initialVariantSize);
    setSelectedVariantColour(initialVariantColour);
    setSelectedMarkerChar(initialMarkerChar);
    setVariantBias(null);
    setUserChangedVariant(false);
    setQuantity(product.moq || 10);
    setActiveThumbIdx(0);
  }, [product.id, product.productGroup]);

  const matchingSizesForCore = Array.from(
    new Set(familyProducts.filter((p) => extractCores(p) === String(selectedCore)).map(extractCrossSection).filter(Boolean))
  ).sort((a, b) => Number(a) - Number(b));

  const matchingCoresForSize = Array.from(
    new Set(
      familyProducts
        .filter((p) => parseFloat(extractCrossSection(p)) === parseFloat(selectedCrossSection))
        .map(extractCores)
        .filter(Boolean)
    )
  ).sort(sortInt);

  const extractPe = (item) => {
    const p = String(item?.protective || '').trim().toUpperCase();
    if (p === 'G' || p === 'X') return p;
    const m = String(item?.core || item?.title || '').match(/\d+\s*([GX])/i);
    return m ? m[1].toUpperCase() : null;
  };

  const availablePeForCombo = (c, s) => {
    const list = Array.from(
      new Set(
        familyProducts
          .filter((p) => extractCores(p) === String(c) && parseFloat(extractCrossSection(p)) === parseFloat(s))
          .map(extractPe)
          .filter(Boolean)
      )
    );
    return list.length > 0 ? list : ['G', 'X'];
  };

  const hasPeSelection = isLappPower && familyProducts.some((p) => ['G', 'X'].includes(extractPe(p)));
  const currentPeOptions = availablePeForCombo(selectedCore, selectedCrossSection);
  const displayCores = cableFilterBias === 'size' && matchingCoresForSize.length > 0 ? matchingCoresForSize : availableCores;
  const displaySizes = cableFilterBias === 'core' && matchingSizesForCore.length > 0 ? matchingSizesForCore : availableSizes;

  const matchingColoursForVariantSize = Array.from(
    new Set(familyProducts.filter((p) => !selectedVariantSize || extractSizeOption(p) === selectedVariantSize).map(extractColourOption).filter(Boolean))
  ).sort(sortColourLabel);
  const matchingSizesForVariantColour = Array.from(
    new Set(
      familyProducts.filter((p) => !selectedVariantColour || extractColourOption(p) === selectedVariantColour).map(extractSizeOption).filter(Boolean)
    )
  ).sort(sortSizeLabel);

  const shownVariantSizes =
    variantBias === 'colour' && matchingSizesForVariantColour.length > 0 ? matchingSizesForVariantColour : allVariantSizes;
  const shownVariantColours =
    variantBias === 'size' && matchingColoursForVariantSize.length > 0 ? matchingColoursForVariantSize : allVariantColours;
  const shownMarkerChars = isPartexMarker ? markerCharChoices(selectedVariantSize, selectedVariantColour) : [];

  const handleCorePick = (c) => {
    setSelectedCore(c);
    setCableFilterBias('core');
    setUserChangedVariant(true);
    const validSizes = Array.from(
      new Set(familyProducts.filter((p) => extractCores(p) === String(c)).map(extractCrossSection).filter(Boolean))
    ).sort((a, b) => Number(a) - Number(b));
    let nextSize = selectedCrossSection;
    if (validSizes.length > 0 && !validSizes.some((s) => parseFloat(s) === parseFloat(selectedCrossSection))) {
      nextSize = validSizes[0];
      setSelectedCrossSection(nextSize);
    }
    const pes = availablePeForCombo(c, nextSize);
    if (!pes.includes(selectedPe)) setSelectedPe(pes[0]);
  };

  const handleSizePick = (s) => {
    setSelectedCrossSection(s);
    setCableFilterBias('size');
    setUserChangedVariant(true);
    const validCores = Array.from(
      new Set(
        familyProducts.filter((p) => parseFloat(extractCrossSection(p)) === parseFloat(s)).map(extractCores).filter(Boolean)
      )
    ).sort(sortInt);
    let nextCore = selectedCore;
    if (validCores.length > 0 && !validCores.includes(String(selectedCore))) {
      nextCore = validCores[0];
      setSelectedCore(nextCore);
    }
    const pes = availablePeForCombo(nextCore, s);
    if (!pes.includes(selectedPe)) setSelectedPe(pes[0]);
  };

  const handleVariantSizePick = (val) => {
    setSelectedVariantSize(val);
    setVariantBias('size');
    setUserChangedVariant(true);
    const validCols = Array.from(
      new Set(familyProducts.filter((p) => extractSizeOption(p) === val).map(extractColourOption).filter(Boolean))
    );
    const nextCol = validCols.length > 0 && !validCols.includes(selectedVariantColour) ? validCols[0] : selectedVariantColour;
    if (nextCol !== selectedVariantColour) setSelectedVariantColour(nextCol);
    const chars = markerCharChoices(val, nextCol);
    if (chars.length > 0 && !chars.includes(selectedMarkerChar)) setSelectedMarkerChar(chars[0]);
  };

  const handleVariantColourPick = (val) => {
    setSelectedVariantColour(val);
    setVariantBias('colour');
    setUserChangedVariant(true);
    const validSizes = Array.from(
      new Set(familyProducts.filter((p) => extractColourOption(p) === val).map(extractSizeOption).filter(Boolean))
    );
    const nextSize = validSizes.length > 0 && !validSizes.includes(selectedVariantSize) ? validSizes[0] : selectedVariantSize;
    if (nextSize !== selectedVariantSize) setSelectedVariantSize(nextSize);
    const chars = markerCharChoices(nextSize, val);
    if (chars.length > 0 && !chars.includes(selectedMarkerChar)) setSelectedMarkerChar(chars[0]);
  };

  const matchedProduct = userChangedVariant
    ? isCableFamily
      ? familyProducts.find(
          (p) =>
            extractCores(p) === String(selectedCore) &&
            parseFloat(extractCrossSection(p)) === parseFloat(selectedCrossSection) &&
            (!hasPeSelection || !extractPe(p) || extractPe(p) === selectedPe)
        ) ||
        familyProducts.find(
          (p) => extractCores(p) === String(selectedCore) && parseFloat(extractCrossSection(p)) === parseFloat(selectedCrossSection)
        )
      : familyProducts.find(
          (p) =>
            (!selectedVariantSize || extractSizeOption(p) === selectedVariantSize) &&
            (!selectedVariantColour || extractColourOption(p) === selectedVariantColour) &&
            (!isPartexMarker || !selectedMarkerChar || p.manufacturerMarkerCharacter === selectedMarkerChar)
        ) ||
        familyProducts.find(
          (p) =>
            (!selectedVariantSize || extractSizeOption(p) === selectedVariantSize) &&
            (!selectedVariantColour || extractColourOption(p) === selectedVariantColour)
        ) ||
        familyProducts.find((p) => extractColourOption(p) === selectedVariantColour) ||
        familyProducts.find((p) => extractSizeOption(p) === selectedVariantSize)
    : null;

  const activeItem = matchedProduct || product;
  const synthesized =
    isLappPower && userChangedVariant && !matchedProduct
      ? synthesizeLappCable(product, selectedCore, selectedCrossSection, selectedPe)
      : null;

  const displayTitle = synthesized ? synthesized.title : activeItem.title;
  const displayPartNo = synthesized ? synthesized.partNo : activeItem.partNo;
  const displayListPrice = synthesized ? synthesized.listPrice : Number(activeItem.listPrice || 0);
  const isPriceOnRequest = Boolean(activeItem.priceOnRequest) || displayListPrice <= 0;
  const displayUom = activeItem.uom || 'mtr';

  const upperProd = `${activeItem.productGroup || ''} ${activeItem.title || ''}`.toUpperCase();
  const isItemMennekes = (activeItem.make || '').toLowerCase() === 'mennekes';
  const isItemPartex = (activeItem.make || '').toLowerCase() === 'partex';
  const isSy = upperProd.includes('CLASSIC 110 SY');
  const isCy = upperProd.includes('CLASSIC 110 CY');
  const is100I = upperProd.replace(/\s+/g, '').includes('100I');
  const isUniplusFR = upperProd.includes('UNIPLUS (FR)');
  const isUniplusFRLS = upperProd.includes('UNIPLUS FR-LSH') || upperProd.includes('UNIPLUS FRLS');
  const isInfraFRLS = upperProd.includes('INFRA FR-LSH') || upperProd.includes('INFRA FRLS');
  const isSilvynRill = upperProd.includes('SILVYN') && upperProd.includes('RILL');
  const isSilvynKlickM = upperProd.includes('SILVYN') && upperProd.includes('KLICK M');
  const isSkintopStM = upperProd.includes('SKINTOP') && upperProd.includes('ST-M');
  const isSkintopGmpGlM = upperProd.includes('SKINTOP') && upperProd.includes('GMP-GL-M');
  const isSkintopStrPg = upperProd.includes('SKINTOP') && (upperProd.includes('STR PG') || upperProd.includes('ST PG'));
  const isSkintopGmpGlPg = upperProd.includes('SKINTOP') && upperProd.includes('GMP-GL PG');
  const isGlandOrNut = isSkintopStM || isSkintopGmpGlM || isSkintopStrPg || isSkintopGmpGlPg;
  const isMetricGlandOrNut = isSkintopStM || isSkintopGmpGlM;

  const silvynSizeKey = String(selectedVariantSize || extractSizeOption(activeItem) || '').match(/^(\d+)/)?.[1];
  const rillSpec = silvynRillSpecs[silvynSizeKey] || null;
  const klickMKey = String(activeItem.core || '').replace(/Sqmm/i, '').replace(/\s/g, '').replace(',', '.').toUpperCase();
  const klickMSpec = silvynKlickMSpecs[klickMKey] || null;

  const glandThreadMatch =
    isSkintopStrPg || isSkintopGmpGlPg
      ? String(activeItem.title || '').match(/\bPG\s*([\d.,]+)/i)?.[1]
      : String(activeItem.title || '').match(/\b(\d+)\s*x\s*[\d.,]+/i)?.[1];
  const glandSizeKey = glandThreadMatch ? String(parseFloat(glandThreadMatch.replace(',', '.'))) : '';
  const stMSpec = skintopMetricSpecs[glandSizeKey] || null;
  const stPgSpec = skintopPgSpecs[glandSizeKey] || null;
  const gmpMSpec = skintopLocknutMetricSpecs[glandSizeKey] || null;
  const gmpPgSpec = skintopLocknutPgSpecs[glandSizeKey] || null;

  const isLiYYTP = upperProd.includes('UNITRONIC') && upperProd.includes('LIYY (TP)');
  const isLiYY = upperProd.includes('UNITRONIC') && upperProd.includes('LIYY') && !isLiYYTP;
  const isLiYCYTP = upperProd.includes('UNITRONIC') && upperProd.includes('LIYCY') && upperProd.includes('TP');
  const isLiYCY = upperProd.includes('UNITRONIC') && upperProd.includes('LIYCY') && !isLiYCYTP;

  const descriptionSections =
    isItemMennekes || isItemPartex
      ? { benefits: [], applications: [], features: activeItem.features || [], approvals: [], makeUp: [] }
      : isSilvynRill
        ? {
            benefits: [
              'Dimensionally stable, flexible and crush-resistant',
              'High flame-retardance and self-extinguishing behaviour according to UL 94 V-0',
              'Lightweight conduit with a fine-profile corrugated structure'
            ],
            applications: [
              'Mechanical engineering and public utilities',
              'Railway applications and vehicle construction',
              'Moving applications',
              'Outdoor applications in black'
            ],
            features: [
              'Halogen- and cadmium-free',
              'Abrasion-resistant',
              'High resistance to oil, petrol, acids and other chemicals',
              'Black version is UV- and weather-resistant'
            ],
            approvals: ['IEC EN 61386-23', 'UL File No. E308201', 'DNV and Lloyd’s Register', 'EN 45545-2 (HL-3)'],
            makeUp: ['Fine-profile corrugated polyamide 6 (PA 6) conduit']
          }
        : isSilvynKlickM
          ? {
              benefits: ['Fast assembly and easy disassembly', 'High tensile strength and sealing performance', 'Rotatable fitting'],
              applications: [
                'Connection of SILVYN® RILL PA 6 and PA 12 protective conduits',
                'Robot-building',
                'Rotating applications'
              ],
              features: [
                'Metric connection thread',
                'Body with inner sealing and upper part with snap-in sleeve',
                'Available in grey (RAL 7031) and black (RAL 9011), with black UV-resistant'
              ],
              approvals: ['UL File No. E308201'],
              makeUp: ['Metric conduit fitting with inner seal and snap-in sleeve']
            }
          : isSkintopStM
            ? {
                benefits: [
                  'Broad cable clamping range with reliable strain relief',
                  'Vibration protection and oil resistance',
                  'Available in multiple colours, including UV-resistant black'
                ],
                applications: [
                  'Machine and equipment manufacturing',
                  'Photovoltaic systems and automation',
                  'Offshore installations and shipyards'
                ],
                features: ['IP66, IP68 (5 bar) and IP69 protection', 'NEMA Type 1 and 12'],
                approvals: ['DIN IEC 62444', 'UL E79903', 'GGVS TÜ.EGG.020-95'],
                makeUp: ['Polyamide body', 'CR sealing insert', 'Metric thread according to DIN EN 60423']
              }
            : isSkintopGmpGlM
              ? {
                  benefits: [
                    'Glass-fibre-reinforced polyamide provides high mechanical stability',
                    'Spanner support helps prevent scratches to the housing',
                    'Secures cable glands in unthreaded boreholes'
                  ],
                  applications: ['Locking metric cable glands in unthreaded enclosure openings', 'Machine and equipment construction'],
                  features: ['Available in silver grey, light grey and black'],
                  approvals: ['DIN IEC 62444', 'UL E79903'],
                  makeUp: ['Glass-fibre-reinforced polyamide counter nut', 'Metric connection according to DIN EN 60423']
                }
              : isSkintopStrPg
                ? {
                    benefits: ['Variable clamping range with strain relief', 'Vibration protection and oil resistance'],
                    applications: ['Space-constrained enclosures', 'Machinery, equipment, photovoltaics and automation'],
                    features: ['Available in silver grey, black and light grey'],
                    approvals: ['PG thread according to DIN 40430', 'UL E79903'],
                    makeUp: ['Polyamide cable gland with integrated sealing insert']
                  }
                : isSkintopGmpGlPg
                  ? {
                      benefits: ['Glass-fibre-reinforced counter nut with collar', 'Provides secure locking in unthreaded boreholes'],
                      applications: ['Securing SKINTOP® ST(R) PG cable glands in enclosure openings'],
                      features: ['Available in silver grey, black and light grey'],
                      approvals: ['PG connection', 'UL E79903'],
                      makeUp: ['Glass-fibre-reinforced polyamide counter nut']
                    }
                  : is100I
                    ? {
                        benefits: ['Space-saving installation due to small cable diameter', 'High electrical performance due to 3 kV test voltage'],
                        applications: [
                          'Plant engineering and construction',
                          'Industrial machinery',
                          'Power circuit for air conditioning installations',
                          'Main power circuit in industrial applications',
                          'Dry or damp interiors under medium mechanical load conditions',
                          'Fixed installation'
                        ],
                        features: ['Flame-retardant according to IEC 60332-1 / IS 10810-53'],
                        approvals: ['IS 694:2010'],
                        makeUp: ['Fine strands of bare copper wires', 'PVC insulation Type D', 'PVC ST 3 outer sheath, grey (RAL 7001)']
                      }
                    : isUniplusFR
                      ? {
                          benefits: ['Time-saving assembly', 'Suitable for internal wiring of devices'],
                          applications: [
                            'Wiring of lamps, devices, switchgear cabinets and distribution boxes',
                            'Installation in tubes, on, in and under plaster, and in closed installation ducts',
                            'For use in dry rooms'
                          ],
                          features: ['Flame-retardant according to IEC 60332-1 / IS 10810-53'],
                          approvals: ['ISI marked according to IS 694:2010'],
                          makeUp: ['Stranded annealed bare copper conductor', 'PVC Type D core insulation']
                        }
                      : isUniplusFRLS
                        ? {
                            benefits: [
                              'ISI compliant and LAPP certified',
                              'Low smoke and low halogen emissions help reduce exposure in case of fire',
                              'Time-saving assembly'
                            ],
                            applications: [
                              'Wiring of lamps, devices, switchgear cabinets and distribution boxes',
                              'Installation in tubes, on, in and under plaster, and in closed installation ducts',
                              'Areas with a high density of people or valuable assets',
                              'For use in dry rooms'
                            ],
                            features: ['Low smoke and low halogen', 'Flame-retardant according to IEC 60332-1 / IS 10810-53'],
                            approvals: ['ISI marked according to IS 694:2010'],
                            makeUp: ['Stranded annealed bare copper conductor', 'FR-LSH PVC Type D core insulation']
                          }
                        : isInfraFRLS
                          ? {
                              benefits: [
                                'ISI-marked, flame-retardant single-core power cable with 1.1 kV nominal voltage',
                                'Flame retardance reduces the risk of flame propagation in a fire',
                                'Low-smoke, low-halogen construction reduces smoke and corrosive or toxic emissions in a fire',
                                'Stranded annealed bare copper conductor provides high conductivity',
                                'FR-LSH PVC Type D core insulation with LAPP-specific properties'
                              ],
                              applications: [
                                'Lighting and power wiring in residential and commercial buildings, including hotels, hospitals and IT parks',
                                'Building wiring on wall surfaces and in concealed conduits, with occasional flexing',
                                'Suitable for dry environments'
                              ],
                              features: ['Flame-retardant according to IEC 60332-1 / IS 10810-53', 'Low smoke and low halogen'],
                              approvals: ['Designed according to IS 1554; ISI marked according to IS 694:2010'],
                              makeUp: ['Stranded annealed bare copper conductor', 'FR-LSH PVC Type D core insulation']
                            }
                          : isSy
                            ? {
                                benefits: ['Extra mechanical protection due to braided steel wire', 'High electrical performance due to 4 kV test voltage'],
                                applications: [
                                  'Plant engineering',
                                  'Industrial machinery',
                                  'Heating and air-conditioning systems',
                                  'Areas with high mechanical stress',
                                  'For fixed installation as well as occasional flexing at free, non-continuously recurring movement without tensile load'
                                ],
                                features: ['Flame-retardant according to IEC 60332-1-2', 'Good chemical resistance, see catalogue appendix T1'],
                                approvals: ['VDE reg. no. 7030'],
                                makeUp: [
                                  'Fine-wire strand made of bare copper wires',
                                  'PVC insulation LAPP P8/1',
                                  'Cores twisted in layers',
                                  'PVC inner sheath, grey',
                                  'Braid of galvanised steel wires',
                                  'PVC outer sheath, transparent'
                                ]
                              }
                            : isCy
                              ? {
                                  benefits: ['Space-saving installation due to small cable diameters', 'High electrical performance due to 4 kV test voltage'],
                                  applications: [
                                    'Plant engineering',
                                    'Industrial machinery',
                                    'Heating and air-conditioning systems',
                                    'Conveyor and transport systems',
                                    'In EMC-sensitive environments (electromagnetic compatibility)'
                                  ],
                                  features: [
                                    'Flame-retardant according to IEC 60332-1-2',
                                    'Good chemical resistance, see catalogue appendix T1',
                                    'High degree of screening; low transfer impedance (max. 250 Ω/km at 30 MHz)'
                                  ],
                                  approvals: ['VDE reg. no. 7030'],
                                  makeUp: [
                                    'Fine-wire strand made of bare copper wires',
                                    'PVC insulation LAPP P8/1',
                                    'Cores twisted in layers',
                                    'PVC inner sheath, grey',
                                    'Tinned-copper braiding',
                                    'PVC outer sheath, transparent'
                                  ]
                                }
                              : isLiYCYTP
                                ? {
                                    benefits: [
                                      'Twisted-pair design decouples circuits and reduces crosstalk',
                                      'Overall copper braid minimises electrical interference'
                                    ],
                                    applications: ['Electronics of computer systems, electronic control equipment, office machines and balances', 'Dry or damp rooms'],
                                    features: ['Good protection against capacitive interference from electric fields', 'Flame-retardant according to IEC 60332-1-2'],
                                    approvals: ['Based on VDE 0812'],
                                    makeUp: [
                                      'Fine-wire strands made of bare copper wires',
                                      'Core insulation made of PVC',
                                      'Twisted-pair structure',
                                      'Tinned-copper braiding',
                                      'PVC outer sheath, grey (similar to pebble grey / RAL 7032)'
                                    ]
                                  }
                                : isLiYCY
                                  ? {
                                      benefits: ['Overall copper braid minimises electrical interference', 'Multifunctional application possibilities'],
                                      applications: ['Screened, compact cables for computer systems, instrumentation technology, office equipment and balances', 'Dry or damp rooms'],
                                      features: ['Flame-retardant according to IEC 60332-1-2'],
                                      approvals: ['Based on VDE 0812'],
                                      makeUp: [
                                        'Fine-wire/multi-wire strands made of bare copper wires',
                                        'Core insulation made of PVC',
                                        'Tinned-copper braiding',
                                        'PVC outer sheath, grey (similar to pebble grey / RAL 7032)'
                                      ]
                                    }
                                  : isLiYYTP
                                    ? {
                                        benefits: ['Decoupling of circuits by means of twisted-pair (TP) design to reduce crosstalk effects'],
                                        applications: ['Dry or damp rooms'],
                                        features: [
                                          'Twisted in pairs to reduce crosstalk; additional screening is often not required',
                                          'Flame-retardant according to IEC 60332-1-2'
                                        ],
                                        approvals: ['Based on VDE 0812'],
                                        makeUp: [
                                          'Fine-wire strand made of bare copper wires',
                                          'Core insulation made of PVC',
                                          'Twisted-pair structure',
                                          'Outer sheath made of PVC',
                                          'Outer sheath colour: grey (similar to pebble grey / RAL 7032)'
                                        ]
                                      }
                                    : isLiYY
                                      ? {
                                          benefits: [
                                            'Space-saving installation due to small cable diameters',
                                            'Multifunctional application possibilities',
                                            'Depending on the quantity, the outer sheath can also be produced in other colours to match your application needs'
                                          ],
                                          applications: [
                                            'Control and signal cable for electronics of computer systems, electronic control equipment, office machines and balances',
                                            'Dry or damp rooms',
                                            'Occasional flexing'
                                          ],
                                          features: ['Small outer diameters despite the large number of cores', 'Flame-retardant according to IEC 60332-1-2'],
                                          approvals: ['Based on VDE 0812'],
                                          makeUp: [
                                            'Fine-wire / multi-wire (0.34 mm²) strand made of bare copper wires',
                                            'Core insulation made of PVC',
                                            'Outer sheath made of PVC',
                                            'Outer sheath colour: grey (similar to pebble grey / RAL 7032)'
                                          ]
                                        }
                                      : {
                                          benefits: [
                                            'High electrical performance due to 4 kV test voltage',
                                            'Oil-resistant according to DIN EN 50290-2-22 (TM54)',
                                            'Space-saving installation due to small cable diameters',
                                            'High flexibility thanks to fine-wire strand copper conductor construction'
                                          ],
                                          applications: [
                                            'Plant engineering, Industrial machinery, Heating and air-conditioning systems',
                                            'Machine tools, automated production lines, and conveyor systems',
                                            'Mainly used in dry, damp and wet interiors (including water-oil mixtures)',
                                            'For fixed installation as well as occasional flexing without tensile load'
                                          ],
                                          features: [
                                            'Flame-retardant according IEC 60332-1-2',
                                            'Good chemical resistance, see catalogue appendix T1',
                                            'Oil-resistant according to DIN EN 50290-2-22 (TM54)'
                                          ],
                                          approvals: [
                                            activeItem.specs?.standards || 'VDE reg. no. 7030',
                                            'CE compliant according to Low Voltage Directive 2014/35/EU'
                                          ],
                                          makeUp: [
                                            'Fine-wire strand made of bare copper wires (Class 5 acc. IEC 60228)',
                                            activeItem.specs?.insulation || 'PVC Insulation LAPP P8/1',
                                            'Cores twisted in layers with optimal lay length',
                                            `Outer sheath: ${activeItem.colour || 'Silver-grey (RAL 7001)'}`
                                          ]
                                        };

  const certificationBadges =
    isItemMennekes || isItemPartex
      ? []
      : is100I || isUniplusFR
        ? [
            { name: 'Flame Retardant', img: '/icons/lapp_feat_Fire.gif', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
            { name: 'ISI IS 694:2010', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
          ]
        : isUniplusFRLS || isInfraFRLS
          ? [
              { name: 'Low Smoke / Low Halogen', bg: 'bg-slate-100 text-slate-800 border-slate-300' },
              { name: 'Flame Retardant', img: '/icons/lapp_feat_Fire.gif', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
              { name: 'ISI IS 694:2010', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
            ]
          : isSilvynRill
            ? [
                { name: 'Flame Retardant UL 94 V-0', img: '/icons/lapp_feat_Fire.gif', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
                { name: 'Halogen-free', bg: 'bg-slate-100 text-slate-800 border-slate-300' },
                { name: 'Chemical Resistant', img: '/icons/lapp_feat_Good_chemical_resistance.png', bg: 'bg-blue-50 text-blue-800 border-blue-200' },
                { name: 'Temperature Resistant', bg: 'bg-amber-50 text-amber-800 border-amber-200' }
              ]
            : isSilvynKlickM
              ? [
                  { name: 'IP68 / IP69', bg: 'bg-sky-50 text-sky-800 border-sky-200' },
                  { name: 'Fast Assembly', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
                  { name: 'Rotatable', bg: 'bg-indigo-50 text-indigo-800 border-indigo-200' }
                ]
              : isSkintopStM
                ? [
                    { name: 'IP66 / IP68 / IP69', bg: 'bg-sky-50 text-sky-800 border-sky-200' },
                    { name: 'Oil Resistant', img: '/icons/lapp_feat_Oil_resistant.png', bg: 'bg-amber-50 text-amber-800 border-amber-200' },
                    { name: 'UV-resistant Black', bg: 'bg-slate-100 text-slate-800 border-slate-300' }
                  ]
                : isSkintopStrPg
                  ? [
                      { name: 'Oil Resistant', img: '/icons/lapp_feat_Oil_resistant.png', bg: 'bg-amber-50 text-amber-800 border-amber-200' },
                      { name: 'Strain Relief', bg: 'bg-teal-50 text-teal-800 border-teal-200' },
                      { name: 'Vibration Protection', bg: 'bg-indigo-50 text-indigo-800 border-indigo-200' }
                    ]
                  : isSkintopGmpGlM || isSkintopGmpGlPg
                    ? [
                        { name: 'Glass-fibre Reinforced', bg: 'bg-slate-100 text-slate-800 border-slate-300' },
                        { name: 'High Mechanical Stability', bg: 'bg-teal-50 text-teal-800 border-teal-200' }
                      ]
                    : isSy
                      ? [
                          { name: 'Flame Retardant', img: '/icons/lapp_feat_Fire.gif', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
                          { name: 'Chemical Resistant', img: '/icons/lapp_feat_Good_chemical_resistance.png', bg: 'bg-blue-50 text-blue-800 border-blue-200' },
                          { name: 'Mechanical Resistance', bg: 'bg-teal-50 text-teal-800 border-teal-200' },
                          { name: 'VDE Audited', img: '/icons/lapp_feat_VDE_audited.gif', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
                        ]
                      : isCy
                        ? [
                            { name: 'Flame Retardant', img: '/icons/lapp_feat_Fire.gif', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
                            { name: 'Chemical Resistant', img: '/icons/lapp_feat_Good_chemical_resistance.png', bg: 'bg-blue-50 text-blue-800 border-blue-200' },
                            { name: 'EMC Screened', bg: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
                            { name: 'VDE Audited', img: '/icons/lapp_feat_VDE_audited.gif', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
                          ]
                        : isLiYY || isLiYYTP || isLiYCY || isLiYCYTP
                          ? [
                              { name: 'Flame Retardant', img: '/icons/lapp_feat_Fire.gif', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
                              ...(isLiYCY || isLiYCYTP ? [{ name: 'EMC Screened', bg: 'bg-indigo-50 text-indigo-800 border-indigo-200' }] : []),
                              { name: 'CE Compliant', img: '/icons/lapp_feat_CE.gif', bg: 'bg-sky-50 text-sky-800 border-sky-200' }
                            ]
                          : [
                              { name: 'Oil Resistant', img: '/icons/lapp_feat_Oil_resistant.png', bg: 'bg-amber-50 text-amber-800 border-amber-200' },
                              { name: 'Flame Retardant', img: '/icons/lapp_feat_Fire.gif', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
                              { name: 'Chemical Resistant', img: '/icons/lapp_feat_Good_chemical_resistance.png', bg: 'bg-blue-50 text-blue-800 border-blue-200' },
                              { name: 'Power Chain', img: '/icons/lapp_feat_Power_chain.png', bg: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
                              { name: 'Torsion Resistant', img: '/icons/lapp_feat_Torsion_resistant.png', bg: 'bg-teal-50 text-teal-800 border-teal-200' },
                              { name: 'VDE Audited', img: '/icons/lapp_feat_VDE_audited.gif', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
                              { name: 'CE Compliant', img: '/icons/lapp_feat_CE.gif', bg: 'bg-sky-50 text-sky-800 border-sky-200' },
                              { name: 'EAC', img: '/icons/lapp_feat_EAC.gif', bg: 'bg-slate-100 text-slate-800 border-slate-300' }
                            ];

  const techRows =
    isItemMennekes || isItemPartex
      ? Object.entries(activeItem.specs || {}).map(([label, val]) => ({
          img: null,
          label,
          val: Array.isArray(val) ? val.join(', ') : String(val)
        }))
      : isSilvynRill && rillSpec
        ? [
            { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Nominal size', val: `${silvynSizeKey} mm` },
            { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Inner × outer diameter', val: `${rillSpec.dimensions} mm` },
            { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Bending radius', val: `${rillSpec.bendingRadius} mm` },
            {
              img: '/icons/lapp_Classification_ETIM_5.gif',
              label: 'Compatible fittings (metric / PG / GPZ)',
              val: `${rillSpec.metricFitting} / ${rillSpec.pgFitting} / ${rillSpec.gpzFitting}`
            },
            { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Packaging', val: `${rillSpec.packaging} m` },
            { img: '/icons/lapp_Conductor_stranding.gif', label: 'Material', val: 'PA 6; silicone-free and halogen-free' },
            { img: '/icons/lapp_Temperature_range.gif', label: 'Temperature range', val: '-40°C to +115°C; short-term +150°C' },
            { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Fire behaviour', val: 'UL 94 V-0; self-extinguishing' },
            {
              img: '/icons/lapp_Classification_ETIM_5.gif',
              label: 'Certifications',
              val: 'IEC EN 61386-23; UL E308201; DNV; Lloyd’s Register; EN 45545-2 (HL-3)'
            },
            { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Colour', val: 'Grey (RAL 7031); black (RAL 9011), UV- and weather-resistant' }
          ]
        : isSilvynKlickM && klickMSpec
          ? [
              {
                img: '/icons/lapp_Classification_ETIM_5.gif',
                label: 'Metric thread',
                val: String(activeItem.core || '').replace(/Sqmm/i, '').trim().replace(/X/i, ' × ').replace(',', '.')
              },
              { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Spanner size', val: `${klickMSpec.wrench} mm` },
              { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Overall length', val: `${klickMSpec.length} mm` },
              { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Thread length', val: `${klickMSpec.threadLength} mm` },
              { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Clear opening', val: `${klickMSpec.opening} mm` },
              {
                img: '/icons/lapp_Classification_ETIM_5.gif',
                label: 'Conduit outer diameter',
                val: `${klickMSpec.conduitDiameter} mm; SILVYN® RILL nominal size ${klickMSpec.rillSize}`
              },
              { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Packaging', val: `${klickMSpec.packaging} pieces per PU` },
              { img: '/icons/lapp_Conductor_stranding.gif', label: 'Material', val: 'PA 6; halogen-free' },
              { img: '/icons/lapp_Temperature_range.gif', label: 'Temperature range', val: '-40°C to +115°C' },
              { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Protection rating', val: 'IP68 / IP69' },
              { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Colour', val: 'Grey (RAL 7031); black (RAL 9011), UV-resistant' }
            ]
          : isSkintopStM && stMSpec
            ? [
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Metric thread', val: `M${glandSizeKey} × 1.5` },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Cable clamping range', val: `${stMSpec.clamp} mm` },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Spanner size', val: `${stMSpec.wrench} mm` },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Overall length', val: `${stMSpec.length} mm` },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Thread length', val: `${stMSpec.threadLength} mm` },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Packaging', val: `${stMSpec.packaging} pieces per PU` },
                { img: '/icons/lapp_Conductor_stranding.gif', label: 'Material', val: 'Polyamide body; CR seal' },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Protection rating', val: 'IP66; IP68 (5 bar); IP69; NEMA Type 1 and 12' },
                { img: '/icons/lapp_Temperature_range.gif', label: 'Temperature range', val: 'Fixed: -40°C to +100°C; dynamic: -20°C to +100°C' },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Standards / approvals', val: 'Metric thread DIN EN 60423; DIN IEC 62444; UL E79903; GGVS TÜ.EGG.020-95' },
                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Colour', val: 'Silver grey RAL 7001; light grey RAL 7035; black RAL 9005 (UV-resistant)' }
              ]
            : isSkintopGmpGlM && gmpMSpec
              ? [
                  { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Metric thread', val: `M${glandSizeKey} × 1.5` },
                  { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Spanner size', val: `${gmpMSpec.wrench} mm` },
                  { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Packaging', val: `${gmpMSpec.packaging} pieces per PU` },
                  { img: '/icons/lapp_Conductor_stranding.gif', label: 'Material', val: 'Glass-fibre-reinforced polyamide' },
                  { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Standards / approvals', val: 'Metric thread DIN EN 60423; DIN IEC 62444; UL E79903' },
                  { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Colour', val: 'Silver grey RAL 7001; light grey RAL 7035; black RAL 9005' }
                ]
              : isSkintopStrPg && stPgSpec
                ? [
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'PG thread', val: `PG ${glandSizeKey}` },
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Cable clamping range', val: `${stPgSpec.clamp} mm` },
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Spanner size', val: `${stPgSpec.wrench} mm` },
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Overall length', val: `${stPgSpec.length} mm` },
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Thread length', val: `${stPgSpec.threadLength} mm` },
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Packaging', val: `${stPgSpec.packaging} pieces per PU` },
                    { img: '/icons/lapp_Conductor_stranding.gif', label: 'Material', val: 'Oil-resistant polyamide' },
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Standards / approvals', val: 'PG thread DIN 40430; UL E79903' },
                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Colour', val: 'Silver grey; black; light grey' }
                  ]
                : isSkintopGmpGlPg && gmpPgSpec
                  ? [
                      { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'PG thread', val: `PG ${glandSizeKey}` },
                      { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Spanner size', val: `${gmpPgSpec.wrench} mm` },
                      { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Packaging', val: `${gmpPgSpec.packaging} pieces per PU` },
                      { img: '/icons/lapp_Conductor_stranding.gif', label: 'Material', val: 'Glass-fibre-reinforced polyamide' },
                      { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Standards / approvals', val: 'PG connection; UL E79903' },
                      { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Colour', val: 'Silver grey; black; light grey' }
                    ]
                  : is100I
                    ? [
                        { img: '/icons/lapp_Core_identification_code.gif', label: 'Core identification code', val: 'As per IS 694:2010' },
                        { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor stranding', val: 'Class V according to IS 8130 / IEC 60228' },
                        { img: '/icons/lapp_Conductor_stranding.gif', label: 'Specific insulation resistance', val: '10 MΩ/km' },
                        { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Minimum bending radius', val: 'Occasional flexing: 15 × cable diameter | Fixed installation: 4 × cable diameter' },
                        { img: '/icons/lapp_Nominal_voltage.gif', label: 'Rated voltage', val: '1100 V' },
                        { img: '/icons/lapp_Test_voltage.gif', label: 'Test voltage', val: '3000 V' },
                        { img: '/icons/lapp_Protective_conductor.gif', label: 'Protective conductor', val: 'G = with protective conductor GN/YE | X = without protective conductor' },
                        { img: '/icons/lapp_Temperature_range.gif', label: 'Range of temperature', val: 'Fixed installation: -5°C to +70°C' }
                      ]
                    : isUniplusFR
                      ? [
                          { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor stranding', val: 'Class V, stranded annealed bare copper (IS 8130 / IEC 60228)' },
                          { img: '/icons/lapp_Conductor_stranding.gif', label: 'Specific insulation resistance', val: '10 MΩ/km' },
                          { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Minimum bending radius', val: 'Fixed installation: 6 × cable diameter | Occasional flexing: 8 × cable diameter' },
                          { img: '/icons/lapp_Nominal_voltage.gif', label: 'Rated voltage', val: '1100 V' },
                          { img: '/icons/lapp_Test_voltage.gif', label: 'Test voltage', val: '3000 V' },
                          { img: '/icons/lapp_Temperature_range.gif', label: 'Range of temperature', val: 'Fixed installation: -5°C to +70°C' },
                          { img: '/icons/lapp_Core_identification_code.gif', label: 'Standard lengths', val: '100 m, 200 m, 300 m and 500 m' }
                        ]
                      : isUniplusFRLS
                        ? [
                            { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor stranding', val: 'Class V, stranded annealed bare copper (IS 8130 / IEC 60228)' },
                            { img: '/icons/lapp_Conductor_stranding.gif', label: 'Specific insulation resistance', val: '10 MΩ/km' },
                            { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Minimum bending radius', val: 'Fixed installation: 6 × cable diameter | Occasional flexing: 8 × cable diameter' },
                            { img: '/icons/lapp_Nominal_voltage.gif', label: 'Rated voltage', val: '1100 V' },
                            { img: '/icons/lapp_Test_voltage.gif', label: 'Test voltage', val: '3000 V' },
                            { img: '/icons/lapp_Temperature_range.gif', label: 'Range of temperature', val: 'Fixed installation: -5°C to +70°C' },
                            { img: '/icons/lapp_Core_identification_code.gif', label: 'Standard lengths', val: '100 m, 300 m and 500 m' }
                          ]
                        : isInfraFRLS
                          ? [
                              { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor', val: 'Stranded annealed bare copper' },
                              { img: '/icons/lapp_Nominal_voltage.gif', label: 'Nominal voltage', val: '1.1 kV' },
                              { img: '/icons/lapp_Temperature_range.gif', label: 'Range of temperature', val: 'Dry environments: -5°C to +70°C' },
                              { img: '/icons/lapp_Core_identification_code.gif', label: 'Standard lengths', val: '90 m and 180 m' },
                              { label: 'Installation', val: 'Fixed installation with occasional flexing' }
                            ]
                          : isLiYCY || isLiYCYTP
                            ? [
                                { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Classification ETIM 5 / ETIM 6', val: 'ETIM 5.0 / 6.0 Class-ID: EC000104 (Control cable)' },
                                { img: '/icons/lapp_Core_identification_code.gif', label: 'Core identification code', val: isLiYCYTP ? 'DIN 47100, refer to Appendix T9' : 'DIN 47100 without colour repetition, refer to Appendix T9' },
                                { img: '/icons/lapp_Nominal_voltage.gif', label: 'Mutual capacitance', val: 'C/C: approx. 120 nF/km | C/S: approx. 160 nF/km' },
                                { img: '/icons/lapp_Nominal_voltage.gif', label: 'Inductivity', val: 'Approx. 0.65 mH/km' },
                                { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor stranding', val: isLiYCYTP ? 'Fine copper wire strands' : 'Fine-wire/multi-wire bare copper strands' },
                                { img: '/icons/lapp_Conductor_stranding.gif', label: 'Screening', val: 'Tinned-copper braiding' },
                                { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Minimum bending radius', val: 'Occasional flexing: 15 × outer diameter | Fixed installation: 6 × outer diameter' },
                                { img: '/icons/lapp_Temperature_range.gif', label: 'Temperature range', val: 'Occasional flexing: -5°C to +70°C | Fixed installation: -40°C to +80°C' }
                              ]
                            : isLiYY || isLiYYTP
                              ? [
                                  { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Classification ETIM 5 / ETIM 6', val: 'ETIM 5.0 / 6.0 Class-ID: EC000104 (Control cable)' },
                                  { img: '/icons/lapp_Core_identification_code.gif', label: 'Core identification code', val: isLiYYTP ? 'DIN 47100, refer to Appendix T9' : 'DIN 47100 without colour repetition, refer to Appendix T9' },
                                  { img: '/icons/lapp_Nominal_voltage.gif', label: 'Mutual capacitance', val: 'Approx. 120 nF/km' },
                                  { img: '/icons/lapp_Nominal_voltage.gif', label: 'Inductivity', val: 'Approx. 0.65 mH/km' },
                                  { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor stranding', val: isLiYYTP ? 'Fine copper wire strands' : 'Stranded, fine-wire 0.34 mm²: 7-wire' },
                                  { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Minimum bending radius', val: 'Occasional flexing: 10 × outer diameter | Fixed installation: 4 × outer diameter' },
                                  { img: '/icons/lapp_Temperature_range.gif', label: 'Temperature range', val: 'Occasional flexing: -5°C to +70°C | Fixed installation: -40°C to +80°C' }
                                ]
                              : isSy || isCy
                                ? [
                                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Classification ETIM 5 / ETIM 6', val: 'ETIM 5.0 / 6.0 Class-ID: EC000104 (Control cable)' },
                                    { img: '/icons/lapp_Core_identification_code.gif', label: 'Core identification code', val: 'Black with white numbers acc. to VDE 0293-334' },
                                    { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor stranding', val: 'Fine wire according to VDE 0295, class 5 / IEC 60228 class 5' },
                                    { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Minimum bending radius', val: 'Occasional flexing: 20 × outer diameter | Fixed installation: 6 × outer diameter' },
                                    { img: '/icons/lapp_Nominal_voltage.gif', label: 'Nominal voltage', val: 'U0/U: 300/500 V' },
                                    { img: '/icons/lapp_Test_voltage.gif', label: 'Test voltage', val: '4000 V' },
                                    { img: '/icons/lapp_Protective_conductor.gif', label: 'Protective conductor', val: 'G = with GN-YE protective conductor | X = without protective conductor' },
                                    { img: '/icons/lapp_Temperature_range.gif', label: 'Temperature range', val: 'Occasional flexing: -5°C to +70°C | Fixed installation: -40°C to +80°C' }
                                  ]
                                : [
                                    { img: '/icons/lapp_Classification_ETIM_5.gif', label: 'Classification ETIM 5 / ETIM 6', val: 'ETIM 5.0 / 6.0 Class-ID: EC000104 (Control cable)' },
                                    { img: '/icons/lapp_Core_identification_code.gif', label: 'Core identification code', val: 'Black with white numbers acc. to VDE 0293-334 (consecutive numbering)' },
                                    { img: '/icons/lapp_Conductor_stranding.gif', label: 'Conductor stranding', val: 'Fine wire according to DIN EN 60228 (VDE 0295), class 5 / IEC 60228 class 5' },
                                    { img: '/icons/lapp_Torsion_movement_in_WTG.gif', label: 'Torsion movement in WTG', val: 'TW-0 & TW-1, refer to Appendix T0' },
                                    { img: '/icons/lapp_Minimum_bending_radius.gif', label: 'Minimum bending radius', val: 'Occasional flexing: 10 × OD | In power chains: 15 × OD | Fixed: 4 × OD' },
                                    { img: '/icons/lapp_Nominal_voltage.gif', label: 'Nominal voltage', val: `U0/U: ${activeItem.specs?.voltage || '300/500 V'}` },
                                    { img: '/icons/lapp_Test_voltage.gif', label: 'Test voltage', val: '4000 V AC' },
                                    { img: '/icons/lapp_Protective_conductor.gif', label: 'Protective conductor', val: 'G = with GN-YE earth core | X = without protective conductor (numbered cores)' },
                                    { img: '/icons/lapp_Temperature_range.gif', label: 'Temperature range', val: 'Flexing: -15°C to +70°C | Fixed installation: -40°C to +80°C' }
                                  ];

  const discountPct = Number(activeItem.discount ?? 0);
  const unitNetPrice = displayListPrice * (1 - discountPct / 100);
  const unitGst = unitNetPrice * 0.18;
  const unitInclGst = unitNetPrice + unitGst;

  const HD_CABLE_IMAGES = [
    '/assets/products/lapp_classic_110_hd.jpg',
    '/assets/products/lapp_classic_110_sy_hd.jpg',
    '/assets/products/lapp_classic_110_cy_hd.jpg',
    '/assets/products/lapp_classic_reel_hd.jpg'
  ];

  const DATA_IMAGES = {
    liyy: '/assets/products/unitronic_liyy_reference.png',
    liycy: '/assets/products/unitronic_liycy_reference.png',
    liyy_tp: '/assets/products/unitronic_liyy_tp_reference.png',
    liycy_tp: '/assets/products/unitronic_liycy_tp_reference.png'
  };

  const COIL_IMAGES = {
    BK: '/assets/products/coil_bk.png', BLACK: '/assets/products/coil_bk.png',
    RD: '/assets/products/coil_rd.png', RED: '/assets/products/coil_rd.png',
    BN: '/assets/products/coil_bn.png', BROWN: '/assets/products/coil_bn.png',
    BU: '/assets/products/coil_bu.png', BLUE: '/assets/products/coil_bu.png',
    GNYE: '/assets/products/coil_gnye.png',
    WH: '/assets/products/coil_wh.png', WHITE: '/assets/products/coil_wh.png',
    OG: '/assets/products/coil_og.png', ORANGE: '/assets/products/coil_og.png',
    VT: '/assets/products/coil_vt.png', VIOLET: '/assets/products/coil_vt.png',
    PK: '/assets/products/coil_pk.png', PINK: '/assets/products/coil_pk.png',
    YE: '/assets/products/coil_ye.png', YL: '/assets/products/coil_ye.png', YELLOW: '/assets/products/coil_ye.png',
    GN: '/assets/products/coil_gn.png', GREEN: '/assets/products/coil_gn.png',
    DBU: '/assets/products/coil_dbu.png',
    LGY: '/assets/products/coil_gy.png', GY: '/assets/products/coil_gy.png', GR: '/assets/products/coil_gy.png', SGY: '/assets/products/coil_gy.png'
  };

  const galleryImages = (() => {
    const uCol = (selectedVariantColour || activeItem.colour || '').toUpperCase();
    const directColorImg = resolveColorImage(activeItem, uCol);
    if (directColorImg) return [directColorImg];
    if (is100I) return ['/assets/products/100I.webp'];
    if (isSy) return ['/assets/products/lapp_classic_110_sy_reference.png'];
    if (isCy) return ['/assets/products/lapp_classic_110_cy_reference.png'];
    if (isLiYYTP) return [DATA_IMAGES.liyy_tp];
    if (isLiYY) return [DATA_IMAGES.liyy];
    if (upperProd.includes('UNITRONIC') && upperProd.includes('LIYCY') && upperProd.includes('(TP)')) return [DATA_IMAGES.liycy_tp];
    if (upperProd.includes('UNITRONIC') && upperProd.includes('LIYCY')) return [DATA_IMAGES.liycy];
    if (isLappData) {
      if (upperProd.includes('LIYCY') && upperProd.includes('TP')) return [DATA_IMAGES.liycy_tp];
      if (upperProd.includes('LIYY') && upperProd.includes('TP')) return [DATA_IMAGES.liyy_tp];
      if (upperProd.includes('LIYCY')) return [DATA_IMAGES.liycy];
      return [DATA_IMAGES.liyy];
    }
    if (isLappPower) {
      if (upperProd.includes('CLASSIC 110') && !upperProd.includes('SY') && !upperProd.includes('CY')) {
        return [
          '/assets/products/olflex_110_1.png',
          '/assets/products/olflex_110_2_v2.png',
          '/assets/products/olflex_110_3.png',
          '/assets/products/olflex_110_4.png'
        ];
      }
      if (
        activeItem.image &&
        !activeItem.image.includes('lapp_classic_110.png') &&
        !activeItem.image.includes('lapp_classic_110_sy.png') &&
        !activeItem.image.includes('lapp_classic_110_cy.png')
      ) {
        return [activeItem.image, ...HD_CABLE_IMAGES.filter((img) => img !== activeItem.image)];
      }
      return HD_CABLE_IMAGES;
    }
    if (makeGroupLower.includes('protective') || upperProd.includes('SILVYN')) {
      return uCol === 'GY' || uCol === 'GR' || uCol === 'LGY' || uCol.includes('GREY')
        ? ['/assets/products/silvyn_rill_gy.png', '/assets/products/silvyn_rill_bk.png']
        : ['/assets/products/silvyn_rill_bk.png', '/assets/products/silvyn_rill_gy.png'];
    }
    if (
      makeGroupLower.includes('cabinet') ||
      makeGroupLower.includes('domestic') ||
      makeGroupLower.includes('housing') ||
      upperProd.includes('UNIPLUS') ||
      upperProd.includes('INFRA')
    ) {
      return [COIL_IMAGES[uCol] || '/assets/products/coil_bk.png'];
    }
    return activeItem.images && activeItem.images.length > 0
      ? activeItem.images
      : [activeItem.image || '/assets/products/lapp_1.png'];
  })();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomStyle({ transform: 'scale(1.85)', transformOrigin: `${xPct}% ${yPct}%` });
  };

  const resetZoom = () => setZoomStyle({ transform: 'scale(1)', transformOrigin: 'center center' });

  const cartPayload = {
    ...activeItem,
    partNo: displayPartNo,
    title: displayTitle,
    listPrice: displayListPrice,
    discount: discountPct,
    selectedCore,
    selectedSize: selectedCrossSection,
    selectedPe,
    quantity
  };

  const fallbackSynth = isCableFamily ? synthesizeLappCable(activeItem, selectedCore, selectedCrossSection, selectedPe) : null;

  return (
    <div className="w-full bg-[#f8fafc] py-5 px-3 sm:px-6 md:px-8">
      <div className="max-w-[1400px] mx-auto space-y-6">
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
          <button type="button" onClick={onBackToCatalog} className="hover:text-[#ff6600] cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <button type="button" onClick={onBackToCatalog} className="hover:text-[#ff6600] cursor-pointer">
            {product.make}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <button type="button" onClick={onBackToCatalog} className="hover:text-[#ff6600] cursor-pointer">
            {product.makeGroup}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-red-600 font-bold truncate max-w-xs">{displayTitle}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 shadow-2xs lg:sticky lg:top-24">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetZoom}
              className="w-full aspect-square flex items-center justify-center bg-white border border-slate-200 rounded-lg relative overflow-hidden cursor-crosshair mb-3.5 group"
              title="Hover to inspect"
            >
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1 rounded-full pointer-events-none z-10 shadow-sm">
                🔍 Hover to zoom
              </div>
              <SmartImage
                src={galleryImages[activeThumbIdx] || product.image}
                fallbackSrc={activeItem.imageSource}
                alt={displayTitle}
                style={zoomStyle}
                className="w-full h-full object-contain p-2 transition-transform duration-150 ease-out pointer-events-none"
              />
            </div>

            <div className="grid grid-cols-4 gap-2">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveThumbIdx(idx)}
                  className={`w-full aspect-square rounded-lg border-2 overflow-hidden bg-white flex items-center justify-center cursor-pointer transition-all ${
                    activeThumbIdx === idx
                      ? 'border-[#ff6600] ring-1 ring-[#ff6600]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <SmartImage
                    src={imgUrl}
                    fallbackSrc={activeItem.imageSource}
                    alt={`view-${idx + 1}`}
                    className="w-full h-full object-contain p-1"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs space-y-4">
            <div>
              <div className="text-[13px] font-bold text-slate-900 mb-1.5">
                Part No: <span className="text-[#0077b6]">{displayPartNo}</span>
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 leading-snug mb-1">{displayTitle}</h1>
              <p className="text-[13px] text-slate-500">
                {isItemPartex
                  ? [activeItem.manufacturerFamilyTitle || activeItem.productGroup, activeItem.manufacturerVariantGroup]
                      .filter(Boolean)
                      .join(' · ')
                  : lappDetailDescriptions[(activeItem.productGroup || '').trim().toUpperCase()] ||
                    activeItem.subtitle ||
                    'Unshielded PVC control cable 300/500V'}
              </p>
            </div>

            <div className="pb-3.5 border-b border-slate-100">
              {isPriceOnRequest ? (
                <div className="text-xl font-extrabold text-slate-900">Price on Request</div>
              ) : (
                <>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-2xl font-extrabold text-slate-900">{formatINR(unitNetPrice)}</span>
                    <span className="text-[11px] font-semibold text-slate-500">+ {formatINR(unitGst)} GST</span>
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium mb-0.5">
                    <span>{formatINR(unitInclGst)}</span> (incl. of all taxes) / {displayUom}
                  </div>
                  {discountPct > 0 && (
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <span className="text-slate-400">List Price</span>
                      <span className="text-slate-400 line-through">{formatINR(displayListPrice)}</span>
                      <span className="text-emerald-600 font-bold">{discountPct}% OFF</span>
                    </div>
                  )}
                </>
              )}
            </div>

            {isCableFamily && (
              <div className="bg-slate-50/80 border border-slate-200/90 rounded-xl p-3 space-y-2.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900">Number of Cores</span>
                      <span className="text-[10px] font-bold text-[#ff6600] bg-orange-50 border border-orange-200/80 px-1.5 py-0.5 rounded">
                        {selectedCore} Cores
                      </span>
                    </div>
                    {cableFilterBias === 'size' && (
                      <button
                        type="button"
                        onClick={() => setCableFilterBias(null)}
                        className="text-[10px] font-bold text-slate-500 hover:text-[#ff6600] underline cursor-pointer"
                      >
                        Show all cores
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-1">
                    {displayCores.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => handleCorePick(c)}
                        className={`w-full h-[28px] flex items-center justify-center rounded-md text-[11px] border transition-all cursor-pointer tabular-nums ${
                          selectedCore === c
                            ? 'bg-[#ff6600] text-white border-[#ff6600] shadow-xs font-extrabold'
                            : 'border-slate-200 text-slate-700 bg-white hover:border-orange-300 hover:bg-orange-50/40 font-semibold'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-200/70">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900">Conductor Cross Section</span>
                      <span className="text-[10px] font-bold text-[#ff6600] bg-orange-50 border border-orange-200/80 px-1.5 py-0.5 rounded">
                        {selectedCrossSection} Sqmm
                      </span>
                    </div>
                    {cableFilterBias === 'core' && (
                      <button
                        type="button"
                        onClick={() => setCableFilterBias(null)}
                        className="text-[10px] font-bold text-slate-500 hover:text-[#ff6600] underline cursor-pointer"
                      >
                        Show all sizes
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-1">
                    {displaySizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSizePick(s)}
                        className={`w-full h-[28px] flex items-center justify-center rounded-md text-[11px] border transition-all cursor-pointer tabular-nums ${
                          selectedCrossSection === s
                            ? 'bg-[#ff6600] text-white border-[#ff6600] shadow-xs font-extrabold'
                            : 'border-slate-200 text-slate-700 bg-white hover:border-orange-300 hover:bg-orange-50/40 font-semibold'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {hasPeSelection && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-200/70">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900">Protective Earth Conductor</span>
                      <span className="text-[10px] font-bold text-slate-700 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                        {selectedPe === 'G' ? 'G (With Ground Wire)' : 'X (No Earth Wire)'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentPeOptions.includes('G') && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPe('G');
                            setUserChangedVariant(true);
                          }}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border flex items-center gap-1.5 transition-all cursor-pointer ${
                            selectedPe === 'G'
                              ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-bold'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                            style={{ background: 'linear-gradient(135deg, #22c55e 50%, #eab308 50%)' }}
                          />
                          <span>With (Yellow/Green - G)</span>
                        </button>
                      )}
                      {currentPeOptions.includes('X') && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPe('X');
                            setUserChangedVariant(true);
                          }}
                          className={`px-3.5 py-1.5 rounded text-xs font-semibold border flex items-center gap-2 transition-all cursor-pointer ${
                            selectedPe === 'X'
                              ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-bold'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-400 inline-block shrink-0" />
                          <span>Without (All Numbered - X)</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {!isCableFamily &&
              (shownVariantSizes.length > 1 || shownVariantColours.length > 1 || shownMarkerChars.length > 1) && (
                <>
                  {shownVariantSizes.length > 1 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-900">
                            {isItemPartex ? 'Variant' : 'Size'}
                          </span>
                          {selectedVariantSize && (
                            <span className="max-w-full break-words text-[9.5px] font-bold text-[#ff6600] bg-orange-50 border border-orange-200/80 px-1.5 py-0.5 rounded-md">
                              {selectedVariantSize}
                            </span>
                          )}
                        </div>
                        {variantBias === 'colour' && (
                          <button
                            type="button"
                            onClick={() => setVariantBias(null)}
                            className="text-[9.5px] font-bold text-slate-500 hover:text-[#ff6600] underline cursor-pointer"
                          >
                            Show all sizes
                          </button>
                        )}
                      </div>

                      {isItemPartex ? (
                        <select
                          value={selectedVariantSize}
                          onChange={(e) => handleVariantSizePick(e.target.value)}
                          aria-label="Select Partex product variant"
                          className="w-full min-w-0 min-h-10 px-3 py-2 text-xs leading-snug text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-[#ff6600]"
                        >
                          {shownVariantSizes.map((sz) => (
                            <option key={sz} value={sz}>
                              {sz}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <div
                          className={`grid ${
                            isMennekes
                              ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                              : isSilvynRill
                                ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5'
                                : isGlandOrNut
                                  ? 'grid-cols-4 sm:grid-cols-6 md:grid-cols-8'
                                  : 'grid-cols-5 sm:grid-cols-9 md:grid-cols-10'
                          } ${isMennekes ? 'gap-2' : 'gap-1'}`}
                        >
                          {shownVariantSizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              aria-pressed={selectedVariantSize === sz}
                              onClick={() => handleVariantSizePick(sz)}
                              className={`w-full min-w-0 ${
                                isItemPartex
                                  ? 'min-h-10 px-2 py-1 text-[10px] leading-snug whitespace-normal break-words'
                                  : isMennekes
                                    ? 'min-h-10 px-2 py-1 text-[9px] leading-snug whitespace-normal'
                                    : isSilvynRill || isMetricGlandOrNut
                                      ? 'min-h-10 px-1 py-1 flex-col gap-0.5 text-[9px] leading-tight whitespace-normal'
                                      : 'h-7 text-[10.5px]'
                              } flex items-center justify-center rounded border transition-all cursor-pointer tabular-nums ${
                                selectedVariantSize === sz
                                  ? 'bg-[#ff6600] text-white border-[#ff6600] shadow-xs font-extrabold'
                                  : 'border-slate-300 text-slate-700 bg-white hover:border-slate-400 hover:bg-slate-50 font-semibold'
                              }`}
                            >
                              {isSilvynRill ? (
                                <>
                                  <span>{sz.split('/')[0].trim()}</span>
                                  <span className="font-medium opacity-80">{sz.split('/')[1]?.trim()}</span>
                                </>
                              ) : isMetricGlandOrNut ? (
                                <>
                                  <span>{sz.split('×')[0].trim()}</span>
                                  <span className="font-medium opacity-80">{sz.split('×')[1]?.trim()}</span>
                                </>
                              ) : (
                                sz
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {shownVariantColours.length > 1 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-900">Colour</span>
                          {selectedVariantColour && (
                            <span className="text-[9.5px] font-bold text-slate-700 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-md">
                              {selectedVariantColour}
                            </span>
                          )}
                        </div>
                        {variantBias === 'size' && (
                          <button
                            type="button"
                            onClick={() => setVariantBias(null)}
                            className="text-[9.5px] font-bold text-slate-500 hover:text-[#ff6600] underline cursor-pointer"
                          >
                            Show all colours
                          </button>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {shownVariantColours.map((col) => {
                          const upperCol = col.toUpperCase();
                          const swatch = COLOUR_SWATCHES[upperCol] || { name: col, bg: '#94a3b8' };
                          return (
                            <button
                              key={col}
                              type="button"
                              onClick={() => handleVariantColourPick(col)}
                              className={`min-h-7 px-2 py-1 rounded text-[10px] border flex items-center gap-1.5 transition-all cursor-pointer ${
                                selectedVariantColour === col
                                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-bold'
                                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 font-semibold'
                              }`}
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-slate-300 inline-block shrink-0"
                                style={{ background: swatch.bg }}
                              />
                              <span>
                                {upperCol === swatch.name.toUpperCase() ? swatch.name : `${upperCol} - ${swatch.name}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {shownMarkerChars.length > 1 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-slate-900">Printed letter / symbol</span>
                        <span className="text-[9.5px] font-bold text-[#ff6600] bg-orange-50 border border-orange-200/80 px-1.5 py-0.5 rounded-md">
                          {formatMarkerSymbol(selectedMarkerChar)}
                        </span>
                      </div>
                      <select
                        value={selectedMarkerChar}
                        onChange={(e) => {
                          setSelectedMarkerChar(e.target.value);
                          setUserChangedVariant(true);
                        }}
                        aria-label="Select Partex printed letter or symbol"
                        className="w-full min-w-0 min-h-10 px-3 py-2 text-xs leading-snug text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-[#ff6600]"
                      >
                        {shownMarkerChars.map((ch) => (
                          <option key={ch} value={ch}>
                            {formatMarkerSymbol(ch)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </>
              )}
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white border border-slate-200 border-t-4 border-t-[#ff6600] rounded-xl p-5 shadow-xs">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-3">
                <span className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">Order Summary</span>
                {discountPct > 0 && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {discountPct}% OFF
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
                <span className="font-medium">Unit Rate:</span>
                {isPriceOnRequest ? (
                  <span className="font-bold text-slate-900">On Request</span>
                ) : (
                  <span className="font-bold text-slate-900">
                    {formatINR(unitInclGst)} <span className="text-[10px] text-slate-400 font-normal">/ {displayUom} (incl. GST)</span>
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between my-3">
                <div>
                  <div className="text-[12.5px] font-bold text-slate-900">Quantity</div>
                  <div className="text-[10px] text-slate-400">
                    Min. order: {activeItem.moq || 10} {displayUom}
                  </div>
                </div>
                <div className="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 10))}
                    className="w-8 h-8 bg-slate-50 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer flex items-center justify-center text-sm"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    step="10"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="w-14 h-8 text-center text-[13px] font-extrabold text-slate-900 bg-white focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 10)}
                    className="w-8 h-8 bg-slate-50 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer flex items-center justify-center text-sm"
                  >
                    +
                  </button>
                </div>
              </div>

              {isCableFamily && (
                <div className="text-[9.5px] text-amber-700 flex items-center gap-1.5 py-1 px-2 bg-amber-50/80 border border-amber-200/70 rounded mb-3 whitespace-nowrap overflow-hidden">
                  <AlertTriangle className="w-3 h-3 shrink-0 text-amber-600" />
                  <span className="truncate font-medium">Caution: order Multiple of 10 Mtrs or 25 mtrs for all multicore</span>
                </div>
              )}

              <div className="py-2.5 border-t border-b border-slate-100 my-3 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-600">
                  <span>
                    Base Price ({quantity} {isCableFamily ? 'Mtrs' : displayUom}):
                  </span>
                  <span className="font-semibold text-slate-800">{formatINR(unitNetPrice * quantity)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>+ GST (18%):</span>
                  <span className="font-semibold text-slate-800">{formatINR(unitGst * quantity)}</span>
                </div>
                <div className="flex items-center justify-between pt-1.5 border-t border-slate-200 text-sm">
                  <span className="font-bold text-slate-900">Price Incl. GST:</span>
                  <span className="font-extrabold text-[#ea580c]">{formatINR(unitInclGst * quantity)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(cartPayload)}
                className="w-full bg-[#ff6600] hover:bg-[#ea580c] active:scale-[0.99] text-white font-extrabold text-[13px] py-3 px-4 rounded-lg uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>ADD TO CART</span>
              </button>
            </div>

            <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl p-4 space-y-2">
              <div className="text-[13px] font-extrabold text-[#166534]">Bulk Order?</div>
              <p className="text-[11.5px] text-[#15803d] leading-snug">
                Need a large quantity? Raise an RFQ to get our best custom B2B pricing for your project.
              </p>
              <button
                type="button"
                onClick={() => onBuyNow(cartPayload)}
                className="w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-xs py-2 rounded-lg uppercase tracking-wider cursor-pointer transition-colors shadow-2xs"
              >
                RAISE RFQ
              </button>
            </div>

            {!isGlandOrNut && !isItemMennekes && !isItemPartex && (
              <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-lg p-4">
                <div className="text-[11.5px] font-extrabold text-[#1e3a8a] uppercase tracking-wider mb-2.5">
                  Technical Data
                </div>
                <div className="grid grid-cols-3 text-center gap-2">
                  <div>
                    <div className="text-[10.5px] text-slate-500 mb-0.5">Outer dia</div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {activeItem.od || synthesized?.od || fallbackSynth?.od || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10.5px] text-slate-500 mb-0.5">Copper</div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {activeItem.copper || synthesized?.copper || fallbackSynth?.copper || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10.5px] text-slate-500 mb-0.5">Weight</div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {activeItem.weight || synthesized?.weight || fallbackSynth?.weight || '—'}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs">
          {!isItemMennekes && !isItemPartex && (
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5 mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ff6600]" />
                {is100I || isSy || isCy ? 'Product features & approvals:' : 'LAPP Tested & Certified Characteristics:'}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {certificationBadges.map((badge, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded border text-[10.5px] font-bold ${badge.bg}`}
                  >
                    {badge.img && <SmartImage src={badge.img} alt="" className="w-3.5 h-3.5 object-contain" />}
                    <span>{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-2.5">
              <h2 className="text-sm font-extrabold text-slate-900 pb-1.5 border-b border-slate-200">
                Product Description
              </h2>
              {(isItemMennekes || isItemPartex
                ? [
                    ['Description', [activeItem.description || displayTitle]],
                    ['Product features', descriptionSections.features]
                  ]
                : [
                    ['Benefits', descriptionSections.benefits],
                    ['Application range', descriptionSections.applications],
                    ['Product features', descriptionSections.features],
                    ['Norm references / Approvals', descriptionSections.approvals],
                    ['Product Make-up', descriptionSections.makeUp]
                  ]
              )
                .filter(([, list]) => list.length > 0)
                .map(([heading, list]) => (
                  <div key={heading} className="space-y-1">
                    <h4 className="text-[11.5px] font-bold text-slate-900">{heading}</h4>
                    <ul className="list-disc pl-4 text-[11px] text-slate-600 space-y-0.5 leading-snug">
                      {list.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>

            <div className="space-y-1.5">
              <h2 className="text-sm font-extrabold text-slate-900 pb-1.5 border-b border-slate-200">
                Technical Data
              </h2>
              {(isItemMennekes || isItemPartex) && techRows.length === 0 ? (
                <p className="text-[11px] text-slate-500">Manufacturer technical data is unavailable for this product.</p>
              ) : (
                techRows.map((row, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 py-1 border-b border-slate-100 last:border-b-0">
                    <div
                      className={`w-6 h-6 rounded border flex items-center justify-center shrink-0 mt-0.5 overflow-hidden ${
                        row.bg || 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      {isItemMennekes || isItemPartex || !row.img ? (
                        <Info className="w-3.5 h-3.5 text-slate-500" />
                      ) : (
                        <SmartImage src={row.img} alt={row.label} className="w-4 h-4 object-contain" />
                      )}
                    </div>
                    <div className="text-[11px] leading-tight">
                      <strong className="block text-slate-900 font-bold mb-0.5">{row.label}</strong>
                      <span className="text-slate-600 leading-snug">{row.val}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
