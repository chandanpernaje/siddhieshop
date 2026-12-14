const COLOR_PALETTE = {
  BK: { fill: '#1e293b', stroke: '#475569', text: '#f8fafc' },
  BLACK: { fill: '#1e293b', stroke: '#475569', text: '#f8fafc' },
  RD: { fill: '#dc2626', stroke: '#991b1b', text: '#ffffff' },
  RED: { fill: '#dc2626', stroke: '#991b1b', text: '#ffffff' },
  BU: { fill: '#2563eb', stroke: '#1d4ed8', text: '#ffffff' },
  BLUE: { fill: '#2563eb', stroke: '#1d4ed8', text: '#ffffff' },
  DBU: { fill: '#1e3a8a', stroke: '#172554', text: '#ffffff' },
  BN: { fill: '#78350f', stroke: '#451a03', text: '#ffffff' },
  BROWN: { fill: '#78350f', stroke: '#451a03', text: '#ffffff' },
  GN: { fill: '#16a34a', stroke: '#15803d', text: '#ffffff' },
  GREEN: { fill: '#16a34a', stroke: '#15803d', text: '#ffffff' },
  YE: { fill: '#eab308', stroke: '#a16207', text: '#1e293b' },
  YL: { fill: '#eab308', stroke: '#a16207', text: '#1e293b' },
  YELLOW: { fill: '#eab308', stroke: '#a16207', text: '#1e293b' },
  GNYE: { fill: '#22c55e', stroke: '#eab308', text: '#ffffff', dual: '#eab308' },
  WH: { fill: '#f1f5f9', stroke: '#94a3b8', text: '#0f172a' },
  WHITE: { fill: '#f1f5f9', stroke: '#94a3b8', text: '#0f172a' },
  OG: { fill: '#f97316', stroke: '#c2410c', text: '#ffffff' },
  ORANGE: { fill: '#f97316', stroke: '#c2410c', text: '#ffffff' },
  VT: { fill: '#7c3aed', stroke: '#5b21b6', text: '#ffffff' },
  PK: { fill: '#ec4899', stroke: '#be185d', text: '#ffffff' },
  GY: { fill: '#94a3b8', stroke: '#64748b', text: '#ffffff' },
  SGY: { fill: '#94a3b8', stroke: '#64748b', text: '#ffffff' },
  LGY: { fill: '#cbd5e1', stroke: '#64748b', text: '#0f172a' }
};

function escXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function getTechIconFallback(src = '') {
  const lower = String(src).toLowerCase();
  let accent = '#ff6600';
  let glyph = 'M12 3v18M3 12h18';
  if (lower.includes('fire')) {
    accent = '#e11d48';
    glyph = 'M12 2c2 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-5 3-7 0 2 1 3 2 3s0-4 0-6z';
  } else if (lower.includes('oil')) {
    accent = '#d97706';
    glyph = 'M12 3s6 6.5 6 11a6 6 0 1 1-12 0c0-4.5 6-11 6-11z';
  } else if (lower.includes('chemical')) {
    accent = '#0284c7';
    glyph = 'M9 3h6M10 3v5l-5 10a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3L14 8V3';
  } else if (lower.includes('vde')) {
    accent = '#059669';
    glyph = 'M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4zm-2 10l2 2 4-4';
  } else if (lower.includes('ce') || lower.includes('eac')) {
    accent = '#0369a1';
    glyph = 'M10 7a5 5 0 1 0 0 10M18 7a5 5 0 1 0 0 10M14 12h4';
  } else if (lower.includes('temp')) {
    accent = '#ea580c';
    glyph = 'M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0z';
  } else if (lower.includes('voltage') || lower.includes('power')) {
    accent = '#f59e0b';
    glyph = 'M13 2L4 14h7l-1 8 9-12h-7l1-8z';
  } else if (lower.includes('radius') || lower.includes('torsion')) {
    accent = '#4f46e5';
    glyph = 'M4 18a14 14 0 0 1 14-14M9 18a9 9 0 0 1 9-9';
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${glyph}"/></svg>`;
  return toDataUri(svg);
}

export function getFallbackProductImage(src = '', alt = '') {
  const s = String(src || '');
  if (s.startsWith('/icons/')) return getTechIconFallback(s);

  const upper = `${s} ${alt}`.toUpperCase();
  const colorKey = Object.keys(COLOR_PALETTE).find((k) => new RegExp(`(?:[-_/\\s]|^)${k}(?:[-.\\s]|$)`, 'i').test(s) || upper.endsWith(` ${k}`));
  const pal = COLOR_PALETTE[colorKey] || null;

  // Logos fallback
  if (upper.includes('ALLIED')) {
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 64"><rect width="260" height="64" rx="10" fill="#ffffff"/><path d="M30 14L18 34h10l-3 16 14-20H29l1-16z" fill="#7E22CE"/><text x="48" y="40" fill="#7E22CE" font-family="Arial,sans-serif" font-weight="900" font-size="22">ALLIED</text><text x="136" y="40" fill="#334155" font-family="Arial,sans-serif" font-weight="700" font-size="18">SERVICES</text></svg>`);
  }

  // Cable sheath / gland / conduit / brand detection
  if (upper.includes('SKINTOP')) {
    const body = pal?.fill || '#94a3b8';
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#f8fafc"/><rect x="85" y="95" width="45" height="50" rx="4" fill="#64748b"/><polygon points="130,80 185,80 195,95 195,145 185,160 130,160" fill="${body}" stroke="#334155" stroke-width="3"/><rect x="195" y="92" width="40" height="56" rx="6" fill="#475569"/><text x="160" y="205" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#334155">${escXml(alt || 'LAPP SKINTOP® Cable Gland')}</text><text x="160" y="222" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#FF5900">IP68 / IP69 Strain Relief</text></svg>`);
  }

  if (upper.includes('SILVYN')) {
    const body = upper.includes('GY') || upper.includes('GREY') ? '#94a3b8' : '#1e293b';
    const ribs = Array.from({ length: 12 }, (_, idx) => `<rect x="${58 + idx * 17}" y="82" width="10" height="76" rx="4" fill="${body}" stroke="#475569" stroke-width="1.5"/>`).join('');
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#f8fafc"/><rect x="52" y="92" width="216" height="56" rx="8" fill="#334155"/>${ribs}<text x="160" y="202" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#334155">${escXml(alt || 'SILVYN® Conduit System')}</text><text x="160" y="220" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#FF5900">Flexible PA 6 Protection</text></svg>`);
  }

  if (upper.includes('COIL') || upper.includes('UNIPLUS') || upper.includes('INFRA')) {
    const ring = pal?.fill || '#dc2626';
    const ring2 = pal?.dual || pal?.stroke || '#991b1b';
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#f8fafc"/><circle cx="160" cy="110" r="66" fill="none" stroke="${ring}" stroke-width="26"/><circle cx="160" cy="110" r="66" fill="none" stroke="${ring2}" stroke-width="5" stroke-dasharray="16 12"/><circle cx="160" cy="110" r="38" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><text x="160" y="114" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="800" fill="#334155">1100V</text><text x="160" y="204" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e293b">${escXml(alt || 'ÖLFLEX® Single Core')}</text><text x="160" y="221" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#FF5900">ISI Marked · LAPP</text></svg>`);
  }

  if (upper.includes('MENNEKES') || upper.includes('PLUG') || upper.includes('RECEPTACLE') || upper.includes('AMAXX') || upper.includes('INLET') || upper.includes('SCHUKO')) {
    const tone = upper.includes('230') || upper.includes('BLUE') ? '#2563eb' : '#d71920';
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#fff1f2"/><rect x="92" y="54" width="136" height="114" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/><circle cx="160" cy="111" r="38" fill="${tone}"/><circle cx="145" cy="100" r="5" fill="#fff"/><circle cx="175" cy="100" r="5" fill="#fff"/><circle cx="160" cy="124" r="6" fill="#fef08a"/><text x="160" y="198" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#9f1239">${escXml(alt || 'MENNEKES CEE Industrial')}</text><text x="160" y="216" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#64748b">IEC 60309 · IP44 / IP67</text></svg>`);
  }

  if (upper.includes('PARTEX') || upper.includes('MARKER') || upper.includes('PROMARK') || upper.includes('VINYL') || upper.includes('HEAT')) {
    const badge = pal?.fill || '#eab308';
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#fffbeb"/><rect x="64" y="88" width="192" height="48" rx="12" fill="${badge}" stroke="#92400e" stroke-width="2.5"/><text x="160" y="119" text-anchor="middle" font-family="monospace" font-size="22" font-weight="900" fill="#0f172a">A1 · B2 · C3</text><text x="160" y="196" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#78350f">${escXml(alt || 'PARTEX Marking Systems')}</text><text x="160" y="214" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#64748b">Swedish Wire &amp; Cable ID</text></svg>`);
  }

  if (upper.includes('EATON') || upper.includes('CONTACTOR') || upper.includes('FUSE') || upper.includes('UPS') || upper.includes('MCB') || upper.includes('ACB') || upper.includes('VCB')) {
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#eff6ff"/><rect x="86" y="48" width="148" height="122" rx="12" fill="#ffffff" stroke="#0065B3" stroke-width="3"/><rect x="108" y="70" width="104" height="32" rx="4" fill="#0065B3"/><rect x="136" y="118" width="48" height="24" rx="4" fill="#0f172a"/><text x="160" y="91" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="900" fill="#ffffff">EATON</text><text x="160" y="200" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">${escXml(alt || 'Eaton Switchgear')}</text><text x="160" y="217" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#64748b">IEC Certified Power Control</text></svg>`);
  }

  if (upper.includes('ALLIED') || upper.includes('ARMOURED') || upper.includes('EARTHING') || upper.includes('TOOL') || upper.includes('LED') || upper.includes('REPAIR')) {
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#faf5ff"/><circle cx="160" cy="108" r="52" fill="#f3e8ff" stroke="#7E22CE" stroke-width="3"/><path d="M166 74L138 112h20l-6 30 30-38h-20l4-30z" fill="#7E22CE"/><text x="160" y="198" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#581c87">${escXml(alt || 'Siddhi Allied Infrastructure')}</text><text x="160" y="215" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="#64748b">LT/HT · Earthing · Tools · LED</text></svg>`);
  }

  // Default LAPP / Multi-core cable illustration (Classic 110 / SY / CY / Unitronic)
  const isSy = upper.includes('110_SY') || upper.includes('110 SY');
  const isCy = upper.includes('110_CY') || upper.includes('110 CY');
  const isData = upper.includes('UNITRONIC') || upper.includes('LIY');
  const sheath = isSy || isCy ? '#cbd5e1' : isData ? '#94a3b8' : '#64748b';
  const accentColor = isCy ? '#d97706' : isSy ? '#475569' : '#ff5900';

  return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#fff7ed"/><rect x="34" y="88" width="160" height="56" rx="8" fill="${sheath}" stroke="#334155" stroke-width="2.5"/><rect x="194" y="94" width="38" height="44" fill="${isCy ? '#f59e0b' : isSy ? '#94a3b8' : '#475569'}"/><circle cx="250" cy="102" r="7" fill="#1e293b" stroke="#b45309" stroke-width="2"/><circle cx="258" cy="116" r="7" fill="#22c55e" stroke="#eab308" stroke-width="2"/><circle cx="250" cy="130" r="7" fill="#1e293b" stroke="#b45309" stroke-width="2"/><text x="114" y="121" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="900" fill="#ffffff">LAPP KABEL</text><text x="160" y="196" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#1e293b">${escXml(alt || 'ÖLFLEX® / UNITRONIC® Cable')}</text><text x="160" y="214" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="${accentColor}">German Precision Cable Technology</text></svg>`);
}
