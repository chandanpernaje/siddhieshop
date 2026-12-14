export const lappPowerSections = [
  {
    key: "ÖLFLEX® CLASSIC 110",
    id: "sectionClassic110",
    num: "1.",
    shortLabel: "Classic 110",
    pill: "Numbered Cores",
    pillClass: "bg-orange-50 border-orange-200 text-[#ea580c]",
    specs: "Bare copper Class 5 • Special PVC Grey (RAL 7001) • U0/U: 300/500V • VDE-Reg. 7030"
  },
  {
    key: "ÖLFLEX® CLASSIC 110 SY",
    id: "sectionClassic110sy",
    num: "2.",
    shortLabel: "Classic 110 SY",
    pill: "Steel Braid (SY)",
    pillClass: "bg-orange-50 border-orange-200 text-[#ea580c]",
    specs: "Internal galvanised steel braid mechanical protection • Transparent PVC outer sheath"
  },
  {
    key: "ÖLFLEX® CLASSIC 110 CY",
    id: "sectionClassic110cy",
    num: "3.",
    shortLabel: "Classic 110 CY",
    pill: "Copper Braid (CY)",
    pillClass: "bg-orange-50 border-orange-200 text-[#ea580c]",
    specs: "Tinned copper wire braid 85% EMC screening • Plant engineering, HVAC, conveyors & drives"
  },
  {
    key: "ÖLFLEX® 100 I",
    id: "section100i",
    num: "4.",
    shortLabel: "Classic 100 I",
    pill: "IS 694 Colour Coded",
    pillClass: "bg-emerald-50 border-emerald-200 text-emerald-800",
    specs: "BIS IS 694:2010 (ISI Marked) • Flame Retardant PVC (FR Only) • Unshielded • Up to 1100V"
  }
];

export const technicalComparisonTables = {
  "data-communication-systems": {
    title: "Technical Comparison • Lapp Data & Communication Sub-Groups",
    columns: ["Product Group", "Core Coding Scheme", "Screening / Pair Construction", "Voltage / Standard", "Primary Use Case"],
    rows: [
      [{ text: "UNITRONIC® LiYY", bold: true }, { text: "DIN 47100 colour coded" }, { text: "Unshielded (Standard)" }, { text: "DIN 47100 / Low-capacitance PVC" }, { text: "Control & signal transmission in dry/damp rooms" }],
      [{ text: "UNITRONIC® LiYCY", bold: true }, { text: "DIN 47100 colour coded" }, { text: "Tinned Copper Wire Braid (EMC)", highlight: "bold" }, { text: "DIN 47100 / EMC Compliant", highlight: "blue" }, { text: "Interference-free data transmission in industrial environments" }],
      [{ text: "UNITRONIC® LiYY (TP)", bold: true }, { text: "DIN 47100 colour coded" }, { text: "Twisted Pairs (TP) – Unshielded", highlight: "bold" }, { text: "DIN 47100 / Reduced Crosstalk", highlight: "orange" }, { text: "Decoupled signal lines & process control" }],
      [{ text: "UNITRONIC® LiYCY (TP)", bold: true }, { text: "DIN 47100 colour coded" }, { text: "Twisted Pairs + Tinned Copper Braid", highlight: "green" }, { text: "DIN 47100 / Full EMC & Crosstalk", highlight: "green" }, { text: "RS485/RS422 bus systems & high-noise automation" }]
    ]
  },
  "cable-glands-and-nuts": {
    title: "Technical Comparison • SKINTOP® Cable Glands & Lock Nuts",
    columns: ["Product Group", "Thread Standard", "Component Type / Material", "Protection Rating", "Primary Use Case"],
    rows: [
      [{ text: "SKINTOP® ST-M", bold: true }, { text: "Metric (M12 – M63)", highlight: "orange" }, { text: "Cable Gland (Oil-resistant Polyamide PA 6)", highlight: "bold" }, { text: "IP68 (5 bar) / IP69", highlight: "green" }, { text: "Metric enclosure cable entry with strain relief" }],
      [{ text: "SKINTOP® GMP-GL-M", bold: true }, { text: "Metric (M12 – M63)", highlight: "orange" }, { text: "Counter Nut (Glass-fibre reinforced PA)", highlight: "bold" }, { text: "High mechanical torque" }, { text: "Securing metric SKINTOP® glands on thin panels" }],
      [{ text: "SKINTOP® ST", bold: true }, { text: "PG (PG 7 – PG 48)", highlight: "blue" }, { text: "Cable Gland (Oil-resistant Polyamide PA 6)", highlight: "bold" }, { text: "IP68 (5 bar)", highlight: "green" }, { text: "PG-threaded control boxes & junction boxes" }],
      [{ text: "SKINTOP® GMP-GL", bold: true }, { text: "PG (PG 7 – PG 48)", highlight: "blue" }, { text: "Counter Nut (Glass-fibre reinforced PA)", highlight: "bold" }, { text: "High vibration resistance" }, { text: "Securing PG-threaded SKINTOP® glands" }]
    ]
  },
  "cable-protective": {
    title: "Technical Comparison • SILVYN® Cable Protective Conduits & Fittings",
    columns: ["Product Group", "Construction", "Material", "Protection / Rating", "Primary Use Case"],
    rows: [
      [{ text: "SILVYN® RILL PA 6", bold: true }, { text: "Parallel corrugated flexible conduit", highlight: "bold" }, { text: "Modified Polyamide PA 6" }, { text: "IP68 / High abrasion & impact", highlight: "green" }, { text: "Dynamic machine routing, robotics & plant cabling" }],
      [{ text: "SILVYN® KLICK", bold: true }, { text: "PG threaded quick-lock fitting", highlight: "orange" }, { text: "Polyamide PA 6 + Integral Seal" }, { text: "IP68 / Fast snap-in assembly", highlight: "green" }, { text: "Connecting SILVYN® RILL conduits to enclosures" }]
    ]
  },
  "cabinet-single-core": {
    title: "Technical Comparison • ÖLFLEX® UNIPLUS Cabinet Single Cores",
    columns: ["Product Group", "Flame / Smoke Rating", "Voltage Rating", "Standards", "Primary Use Case"],
    rows: [
      [{ text: "ÖLFLEX® UNIPLUS (FR)", bold: true }, { text: "Flame Retardant (FR)", highlight: "orange" }, { text: "Up to 1100V AC", highlight: "bold" }, { text: "ISI Marked, IEC 60332-1, IS 10810-53", highlight: "blue" }, { text: "Control cabinets, switchgear & internal panel wiring" }],
      [{ text: "ÖLFLEX® UNIPLUS FRLS", bold: true }, { text: "Flame Retardant Low Smoke (FRLS)", highlight: "green" }, { text: "Up to 1100V AC", highlight: "bold" }, { text: "ISI Marked, IS 694:2010, FRLS", highlight: "green" }, { text: "High-density panels, public infrastructure & enclosed ducts" }]
    ]
  },
  "domestic-housing-wire": {
    title: "Technical Comparison • ÖLFLEX® INFRA Domestic & Building Wires",
    columns: ["Product Group", "Insulation & Safety", "Voltage Rating", "Standards", "Primary Use Case"],
    rows: [
      [{ text: "ÖLFLEX® Infra FRLS", bold: true }, { text: "Flame Retardant Low Smoke (FRLS)", highlight: "green" }, { text: "Up to 1100V AC", highlight: "bold" }, { text: "ISI Marked, IS 694:2010", highlight: "green" }, { text: "Residential, commercial buildings, offices & conduit wiring" }]
    ]
  }
};

export const lappSeriesSubtitles = {
  "ÖLFLEX® CLASSIC 110": "Unshielded PVC control cable 300/500V",
  "ÖLFLEX® CLASSIC 110 SY": "Steel wire braided mechanical protection cable",
  "ÖLFLEX® CLASSIC 110 CY": "Screened control cable for EMC-compliance",
  "ÖLFLEX® 100 I": "ISI Marked PVC Cables With Colour coded as per IS 694:2010",
  "ÖLFLEX® 100I": "ISI Marked PVC Cables With Colour coded as per IS 694:2010",
  "UNITRONIC® LiYY": "Data transmission cable with colour code acc. to DIN 47100",
  "UNITRONIC® LiYCY": "Screened low-frequency PVC data cable with core identification acc. to DIN 47100",
  "UNITRONIC® LiYY (TP)": "Data transmission cable with colour code acc. to DIN 47100 and twisted pairs",
  "UNITRONIC® LiYCY (TP)": "Screened low-frequency PVC data cable with twisted pairs and core identification acc. to DIN 47100",
  "SKINTOP® ST-M": "Metric polyamide cable gland with broad clamping range, strain relief and IP66/IP68/IP69 protection",
  "SKINTOP® GMP-GL-M": "Glass-fibre-reinforced metric counter nut for secure, high-stability cable-gland mounting",
  "SKINTOP® STR PG": "Oil-resistant PG polyamide cable gland with variable clamping range, vibration protection and strain relief",
  "SKINTOP® GMP-GL PG": "Glass-fibre-reinforced PG counter nut with collar for SKINTOP® ST(R) glands",
  "SILVYN® RILL PA 6": "Flexible, crush-resistant PA 6 corrugated conduit with UL 94 V-0 fire behaviour and broad chemical resistance",
  "SILVYN® KLICK M": "Rotatable metric conduit fitting for SILVYN® RILL with inner sealing and snap-in sleeve",
  "SILVYN® KLICK": "Conduit fittings for SILVYN® RILL protective conduits",
  "ÖLFLEX® UNIPLUS (FR)": "ISI-marked single-core installation wire with stranded annealed copper, PVC Type D insulation and flame retardance up to 1100 V.",
  "ÖLFLEX® UNIPLUS FRLS": "ISI-marked single-core wire with low-smoke, low-halogen PVC Type D insulation and flame retardance up to 1100 V.",
  "ÖLFLEX® UNIPLUS FR-LSH": "ISI-marked single-core wire with low-smoke, low-halogen PVC Type D insulation and flame retardance up to 1100 V.",
  "ÖLFLEX® INFRA FRLS": "ISI-marked single-core power cable with 1.1 kV nominal voltage, flame-retardant and low-smoke, low-halogen FR-LSH PVC Type D insulation.",
  "ÖLFLEX® INFRA FR-LSH": "ISI-marked single-core power cable with 1.1 kV nominal voltage, flame-retardant and low-smoke, low-halogen FR-LSH PVC Type D insulation."
};

export const mennekesOptionLabels = {
  "2 external fixing points": "2-point fixing",
  "20° inclination": "20° angled",
  "connectors schuko": "SCHUKO® connectors",
  ergocontact: "ErgoCONTACT",
  "ergocontact, ergonomic enclosure": "ErgoCONTACT · ergonomic grip",
  "external fixing": "External fixing",
  "highly heat resistant contact carrier": "Heat-resistant contact carrier",
  "inlet with pilot contacts": "Pilot-contact inlet",
  "inlet, flange": "Flanged inlet",
  "inlet, nickel plated": "Nickel-plated inlet",
  "inlet, nickel plated contacts": "Nickel-plated inlet contacts",
  "nickel plated contacts": "Nickel-plated contacts",
  "optional breakers and rcds": "Optional MCB/RCD protection",
  "plugs schuko": "SCHUKO® plugs",
  "schuko panel mounted": "SCHUKO® panel socket",
  "screw terminals ergocontact": "Screw terminals · ErgoCONTACT",
  straight: "Straight",
  "switched, mechanical duo-interlock": "Mechanical DUO-interlock",
  "x-contact": "X-CONTACT",
  "x-contact rcds": "X-CONTACT with RCD",
  "x-contact, 15° inclination": "X-CONTACT · 15° angled",
  "x-contact, 20° inclination": "X-CONTACT · 20° angled",
  "x-contact, highly heat resistan": "X-CONTACT · heat-resistant carrier",
  "x-contact, highly heat resistant contact carrier": "X-CONTACT · heat-resistant carrier",
  "x-contact, internal fixing": "X-CONTACT · internal fixing",
  "x-contact, sealed against dust": "X-CONTACT · dust-sealed",
  "x-contact, straight": "X-CONTACT · straight",
  "x-contact, switched": "X-CONTACT · switched",
  "x-contact, switched, mechanical duo-interlock": "X-CONTACT · DUO-interlocked"
};

export const lappDetailDescriptions = {
  "ÖLFLEX® CLASSIC 110": "VDE-registered oil-resistant PVC control cable for a wide range of applications",
  "ÖLFLEX® CLASSIC 110 SY": "Steel-wire braided PVC control cable with transparent outer sheath",
  "ÖLFLEX® CLASSIC 110 CY": "Screened PVC control cable with transparent outer sheath",
  "ÖLFLEX® 100I": "ISI-marked, PVC-insulated with up to 1100V voltage with Flame Retardant Low Smoke.",
  "UNITRONIC® LIYY": "Low-frequency PVC data cable with colour code acc. to DIN 47100",
  "UNITRONIC® LIYCY": "Screened low-frequency PVC data cable with core identification acc. to DIN 47100",
  "UNITRONIC® LIYY (TP)": "Low-frequency PVC data cable with twisted pairs to reduce crosstalk",
  "UNITRONIC® LIYCY (TP)": "Screened low-frequency PVC data cable with twisted pairs and core identification acc. to DIN 47100",
  "SKINTOP® ST-M": "Metric polyamide cable gland with broad clamping range, strain relief and IP66/IP68/IP69 protection",
  "SKINTOP® GMP-GL-M": "Glass-fibre-reinforced metric counter nut for secure, high-stability cable-gland mounting",
  "SKINTOP® ST": "Oil-resistant polyamide PG cable gland with variable clamping range, vibration protection and strain relief",
  "SKINTOP® STR PG": "Oil-resistant polyamide PG cable gland with variable clamping range, vibration protection and strain relief",
  "SKINTOP® GMP-GL": "Glass-fibre-reinforced PG counter nut with collar for SKINTOP® ST(R) glands",
  "SKINTOP® GMP-GL PG": "Glass-fibre-reinforced PG counter nut with collar for SKINTOP® ST(R) glands",
  "SILVYN® RILL PA 6": "Flexible, crush-resistant PA 6 corrugated conduit with UL 94 V-0 fire behaviour and broad chemical resistance",
  "SILVYN® KLICK M": "Rotatable metric conduit fitting for SILVYN® RILL with inner sealing and snap-in sleeve",
  "SILVYN® KLICK PG": "PG threaded conduit fitting for SILVYN® RILL",
  "ÖLFLEX® UNIPLUS (FR)": "ISI-marked single-core installation wire with stranded annealed copper, PVC Type D insulation and flame retardance up to 1100 V.",
  "ÖLFLEX® UNIPLUS FRLS": "ISI-marked single-core wire with low-smoke, low-halogen PVC Type D insulation and flame retardance up to 1100 V.",
  "ÖLFLEX® UNIPLUS FR-LSH": "ISI-marked single-core wire with low-smoke, low-halogen PVC Type D insulation and flame retardance up to 1100 V.",
  "ÖLFLEX® INFRA": "ISI-marked single-core power cable with 1.1 kV nominal voltage, flame-retardant and low-smoke, low-halogen FR-LSH PVC Type D insulation.",
  "ÖLFLEX® INFRA FRLS": "ISI-marked single-core power cable with 1.1 kV nominal voltage, flame-retardant and low-smoke, low-halogen FR-LSH PVC Type D insulation.",
  "ÖLFLEX® INFRA FR-LSH": "ISI-marked single-core power cable with 1.1 kV nominal voltage, flame-retardant and low-smoke, low-halogen FR-LSH PVC Type D insulation."
};

export const silvynRillSpecs = {
  10: { dimensions: "6.5 × 10", bendingRadius: "13", metricFitting: "10 × 1.0", pgFitting: "7 / -", gpzFitting: "12 × 1.5 / 7", packaging: "50" },
  13: { dimensions: "10 × 13", bendingRadius: "20", metricFitting: "12 × 1.5 / 16 × 1.5", pgFitting: "9", gpzFitting: "16 × 1.5 / 9", packaging: "50" },
  16: { dimensions: "12 × 15.8", bendingRadius: "35", metricFitting: "16 × 1.5 / 20 × 1.5", pgFitting: "11", gpzFitting: "20 × 1.5 / 11", packaging: "50" },
  18: { dimensions: "14.3 × 18.5", bendingRadius: "40", metricFitting: "—", pgFitting: "13.5", gpzFitting: "— / 13.5", packaging: "50" },
  21: { dimensions: "16.5 × 21.2", bendingRadius: "45", metricFitting: "20 × 1.5", pgFitting: "16", gpzFitting: "25 × 1.5 / 16", packaging: "50" },
  28: { dimensions: "23 × 28.5", bendingRadius: "55", metricFitting: "25 × 1.5", pgFitting: "21", gpzFitting: "32 × 1.5 / 21", packaging: "50" },
  34: { dimensions: "29 × 34.5", bendingRadius: "65", metricFitting: "32 × 1.5", pgFitting: "29", gpzFitting: "40 × 1.5 / 29", packaging: "25" },
  42: { dimensions: "36 × 42.5", bendingRadius: "90", metricFitting: "40 × 1.5", pgFitting: "36", gpzFitting: "50 × 1.5 / 36", packaging: "25" },
  54: { dimensions: "48 × 54.5", bendingRadius: "100", metricFitting: "50 × 1.5", pgFitting: "48", gpzFitting: "63 × 1.5 / 48", packaging: "25" }
};

export const silvynKlickMSpecs = {
  "M10X1.0": { wrench: "16", length: "34.5", threadLength: "12", opening: "6", conduitDiameter: "10", rillSize: "10", packaging: "50" },
  "M12X1.5": { wrench: "18", length: "37", threadLength: "12", opening: "7", conduitDiameter: "13", rillSize: "13", packaging: "50" },
  "M16X1.5/1": { wrench: "18", length: "37", threadLength: "12", opening: "10", conduitDiameter: "13", rillSize: "13", packaging: "50" },
  "M16X1.5/2": { wrench: "21", length: "39", threadLength: "12", opening: "11", conduitDiameter: "15.8", rillSize: "16", packaging: "50" },
  "M20X1.5/1": { wrench: "21", length: "39", threadLength: "13", opening: "12", conduitDiameter: "15.8", rillSize: "16", packaging: "50" },
  "M20X1.5/2": { wrench: "27", length: "44.5", threadLength: "13", opening: "16", conduitDiameter: "21.2", rillSize: "21", packaging: "50" },
  "M25X1.5": { wrench: "34", length: "47", threadLength: "13", opening: "20.5", conduitDiameter: "28.5", rillSize: "28", packaging: "25" },
  "M25X1.5/1": { wrench: "34", length: "47", threadLength: "13", opening: "20.5", conduitDiameter: "28.5", rillSize: "28", packaging: "25" },
  "M32X1.5": { wrench: "40", length: "51", threadLength: "15", opening: "25.5", conduitDiameter: "34.5", rillSize: "34", packaging: "25" },
  "M40X1.5": { wrench: "55", length: "76", threadLength: "17", opening: "32", conduitDiameter: "42.5", rillSize: "42", packaging: "25" },
  "M50X1.5/2": { wrench: "65", length: "88", threadLength: "17", opening: "42.5", conduitDiameter: "54.5", rillSize: "54", packaging: "10" },
  "M63X1.5": { wrench: "70", length: "88", threadLength: "17", opening: "49", conduitDiameter: "54.5", rillSize: "54", packaging: "10" }
};

export const skintopMetricSpecs = {
  12: { clamp: "3.5–7", wrench: "15", length: "30", threadLength: "8", packaging: "100" },
  16: { clamp: "4–10", wrench: "19", length: "34", threadLength: "8", packaging: "100" },
  20: { clamp: "6–13", wrench: "25", length: "37", threadLength: "9", packaging: "100" },
  25: { clamp: "8–17", wrench: "30", length: "40", threadLength: "10", packaging: "50" },
  32: { clamp: "9–21", wrench: "36", length: "47", threadLength: "10", packaging: "25" },
  40: { clamp: "16–28", wrench: "46", length: "52", threadLength: "10", packaging: "10" },
  50: { clamp: "27–34", wrench: "55", length: "62", threadLength: "12", packaging: "5" },
  63: { clamp: "34–45", wrench: "66", length: "71", threadLength: "12", packaging: "5" }
};

export const skintopPgSpecs = {
  7: { clamp: "2.5–6.5", wrench: "15", length: "32", threadLength: "7.8", packaging: "100" },
  9: { clamp: "3.5–8", wrench: "19", length: "36", threadLength: "8", packaging: "100" },
  11: { clamp: "4–10", wrench: "22", length: "38", threadLength: "8", packaging: "100" },
  "13.5": { clamp: "6–12", wrench: "24", length: "41", threadLength: "9", packaging: "100" },
  16: { clamp: "9–14", wrench: "27", length: "44", threadLength: "10", packaging: "50" },
  21: { clamp: "13–18", wrench: "33", length: "49", threadLength: "11", packaging: "50" },
  29: { clamp: "14–25", wrench: "42", length: "56", threadLength: "10.7", packaging: "25" },
  36: { clamp: "24–32", wrench: "53", length: "66", threadLength: "13.3", packaging: "10" },
  42: { clamp: "35–38", wrench: "60", length: "68", threadLength: "13.4", packaging: "5" },
  48: { clamp: "39–44", wrench: "65", length: "69", threadLength: "14.3", packaging: "5" }
};

export const skintopLocknutMetricSpecs = {
  12: { wrench: "17", packaging: "100" },
  16: { wrench: "22", packaging: "100" },
  20: { wrench: "27", packaging: "100" },
  25: { wrench: "34", packaging: "100" },
  32: { wrench: "41", packaging: "100" },
  40: { wrench: "50", packaging: "25" },
  50: { wrench: "60", packaging: "25" },
  63: { wrench: "75", packaging: "25" }
};

export const skintopLocknutPgSpecs = {
  7: { wrench: "19", packaging: "100" },
  9: { wrench: "22", packaging: "100" },
  11: { wrench: "24", packaging: "100" },
  "13.5": { wrench: "27", packaging: "100" },
  16: { wrench: "30", packaging: "100" },
  21: { wrench: "36", packaging: "50" },
  29: { wrench: "46", packaging: "50" },
  36: { wrench: "60", packaging: "25" },
  42: { wrench: "65", packaging: "25" },
  48: { wrench: "70", packaging: "25" }
};

const skintopStMImages = {
  SGY: "/assets/products/skintop-st-m-official-1.jpeg",
  GY: "/assets/products/skintop-st-m-official-1.jpeg",
  BK: "/assets/products/skintop-st-m-official-2.jpeg",
  LGY: "/assets/products/skintop-st-m-official-3.jpeg"
};

const skintopGmpGlMImages = {
  SGY: "/assets/products/skintop-gmp-gl-m-official.jpeg",
  GY: "/assets/products/skintop-gmp-gl-m-light-grey.png",
  BK: "/assets/products/skintop-gmp-gl-m-black.png",
  LGY: "/assets/products/skintop-gmp-gl-m-light-grey.png"
};

const skintopStrPgImages = {
  SGY: "/assets/products/skintop-str-pg-official-sgy.jpeg",
  BK: "/assets/products/skintop-str-pg-black.png",
  LGY: "/assets/products/skintop-str-pg-light-grey.png"
};

const skintopGmpGlPgImages = {
  SGY: "/assets/products/skintop-gmp-gl-pg-official-sgy.jpeg",
  GY: "/assets/products/skintop-gmp-gl-pg-light-grey.png",
  BK: "/assets/products/skintop-gmp-gl-pg-black.png",
  LGY: "/assets/products/skintop-gmp-gl-pg-light-grey.png"
};

const uniplusImages = {
  BK: "/assets/products/uniplus-bk.png",
  BN: "/assets/products/uniplus-bn.png",
  BU: "/assets/products/uniplus-bu.png",
  DBU: "/assets/products/uniplus-dbu.png",
  GN: "/assets/products/uniplus-gn.png",
  GNYE: "/assets/products/uniplus-gnye.png",
  GY: "/assets/products/uniplus-gy.png",
  OG: "/assets/products/uniplus-og.png",
  PK: "/assets/products/uniplus-pk.png",
  RD: "/assets/products/uniplus-rd.png",
  TP: "/assets/products/uniplus-tp.png",
  VT: "/assets/products/uniplus-vt.png",
  WH: "/assets/products/uniplus-wh.png",
  YE: "/assets/products/uniplus-ye.png"
};

const infraImages = {
  BK: "/assets/products/infra-bk.png",
  BN: "/assets/products/infra-bn.png",
  BU: "/assets/products/infra-bu.png",
  GN: "/assets/products/infra-gn.png",
  GY: "/assets/products/infra-gy.png",
  RD: "/assets/products/infra-rd.png",
  WH: "/assets/products/infra-wh.png",
  YE: "/assets/products/infra-ye.png"
};

export function resolveColorImage(product, selectedColour) {
  const upperName = `${product?.productGroup || ""} ${product?.title || ""}`.toUpperCase();
  const pickFrom = (map) => {
    const code = [selectedColour, product?.colour]
      .map((c) => String(c || "").trim().toUpperCase())
      .find((c) => map[c]);
    if (code) return map[code];
    const tailMatch = String(product?.title || "").trim().toUpperCase().match(/([A-Z]+)$/);
    return (tailMatch && map[tailMatch[1]]) || null;
  };

  if (upperName.includes("SKINTOP") && upperName.includes("GMP-GL PG")) return pickFrom(skintopGmpGlPgImages);
  if (upperName.includes("SKINTOP") && upperName.includes("STR PG")) return pickFrom(skintopStrPgImages);
  if (upperName.includes("SKINTOP") && upperName.includes("GMP-GL-M")) return pickFrom(skintopGmpGlMImages);
  if (upperName.includes("SKINTOP") && upperName.includes("ST-M")) return pickFrom(skintopStMImages);
  if (upperName.includes("INFRA")) return pickFrom(infraImages);
  if (upperName.includes("UNIPLUS")) return pickFrom(uniplusImages);
  return null;
}

export function synthesizeLappCable(product, coresStr, sizeStr, protectiveStr) {
  const cores = parseInt(coresStr, 10) || 2;
  const size = parseFloat(sizeStr) || 0.75;
  const pe = (cores >= 3 && protectiveStr === "G") || (protectiveStr === "G" && cores === 2) ? "G" : "X";
  const upperGroup = (product.productGroup || product.title || "").toUpperCase();
  const isSy = upperGroup.includes("SY");
  const isCy = upperGroup.includes("CY");
  const is100i = upperGroup.includes("100") && !upperGroup.includes("110");
  const title = `${product.productGroup || "ÖLFLEX® CLASSIC 110"} ${cores}${pe} ${sizeStr}`;
  let partNo = product.partNo || "1119002";

  if (!isSy && !isCy && !is100i) {
    const table = {
      "0.5": { 2: "1119752", 3: "1119003", 4: "1119004", 5: "1119005", 7: "1119007" },
      "0.75": { 2: "1119002", 3: "1119103", 4: "1119104", 5: "1119105", 7: "1119107" },
      "1.0": { 2: "1119202", 3: "1119203", 4: "1119204", 5: "1119205", 7: "1119207" },
      "1.5": { 2: "1119152", 3: "1119153", 4: "1119154", 5: "1119155", 7: "1119157" },
      "2.5": { 2: "1119252", 3: "1119253", 4: "1119254", 5: "1119255", 7: "1119257" },
      "4.0": { 2: "1119352", 3: "1119353", 4: "1119354", 5: "1119355", 7: "1119357" },
      "6.0": { 2: "1119452", 3: "1119453", 4: "1119454", 5: "1119455", 7: "1119457" }
    };
    if (table[sizeStr] && table[sizeStr][coresStr]) partNo = table[sizeStr][coresStr];
  } else if (isSy) {
    const table = {
      "0.75": { 2: "1125002", 3: "1125103", 4: "1125104", 5: "1125105", 7: "1125107" },
      "1.0": { 2: "1125102", 3: "1125203", 4: "1125204", 5: "1125205", 7: "1125207" },
      "1.5": { 2: "1125152", 3: "1125153", 4: "1125154", 5: "1125155", 7: "1125157" },
      "2.5": { 2: "1125252", 3: "1125253", 4: "1125254", 5: "1125255", 7: "1125257" }
    };
    if (table[sizeStr] && table[sizeStr][coresStr]) partNo = table[sizeStr][coresStr];
  } else if (isCy) {
    const table = {
      "0.75": { 2: "1135002", 3: "1135103", 4: "1135104", 5: "1135105", 7: "1135107" },
      "1.0": { 2: "1135102", 3: "1135203", 4: "1135204", 5: "1135205", 7: "1135207" },
      "1.5": { 2: "1135152", 3: "1135153", 4: "1135154", 5: "1135155", 7: "1135157" },
      "2.5": { 2: "1135252", 3: "1135253", 4: "1135254", 5: "1135255", 7: "1135257" }
    };
    if (table[sizeStr] && table[sizeStr][coresStr]) partNo = table[sizeStr][coresStr];
  }

  const csTotal = cores * size;
  let listPrice = Math.round((22 + csTotal * 16.2) * 10) / 10;
  if (isSy) listPrice = Math.round(listPrice * 1.45 * 10) / 10;
  if (isCy) listPrice = Math.round(listPrice * 1.6 * 10) / 10;

  return {
    title,
    partNo,
    listPrice,
    od: `${(4.2 + Math.sqrt(csTotal) * 1.5).toFixed(1)} mm`,
    weight: `${Math.round(20 + csTotal * 14.5)} kg/km`,
    copper: `${Math.round(csTotal * 9.6)} kg/km`
  };
}
