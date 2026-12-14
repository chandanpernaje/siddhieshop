export const companyInfo = {
  name: "Siddhi Kabel Corporation Pvt Ltd",
  shortName: "Siddhi Kabel",
  tagline: "Your Trusted Partner for Electrical Excellence",
  address: "1st block, Siddhi, No 3, 1st Main Rd, Banashankari 3rd Stage, Bengaluru, Karnataka 560085",
  gstin: "29AAKCS4821B1Z4",
  phones: ["9886058511", "9620000947"],
  emails: ["sales@siddhikabel.com", "enquiry@siddhikabel.com"],
  hours: {
    monFri: "9:30 am to 6:30 pm",
    sat: "9:30 am to 5:00 pm",
    sun: "Holiday"
  },
  authorizedDealer: [
    { name: "Lapp", items: "Cable and Accessories" },
    { name: "Eaton", items: "Switch gears, Fuses and UPS" },
    { name: "Partex", items: "Cable & Wire Marking, Marking Machine, Cable ties" },
    { name: "Mennekes", items: "Industrial Plug and Sockets" },
    { name: "Allied Products", items: "LT/HT Cables, Earthing Kits, Repair Tools, Lighting" }
  ]
};

export const lappCategories = [
  {
    id: "power-and-control-cables",
    name: "Power and control cables",
    title: "ÖLFLEX® Power and control cables",
    description: "Flexible, oil-resistant cables that carry power and control signals in machines, production lines and automation systems.",
    usedIn: "Machine tools, conveyors, robotics, control panels",
    icon: "Zap",
    productsCount: 24
  },
  {
    id: "data-communication-systems",
    name: "Data & Communication",
    title: "UNITRONIC® Data communication cables",
    description: "Shielded and unshielded cables for fast, interference-free data transfer with colour code according to DIN 47100 standard.",
    usedIn: "Industrial networks, PLC and sensor wiring, Ethernet",
    icon: "Network",
    productsCount: 24
  },
  {
    id: "cable-glands-and-nuts",
    name: "Cables Glands and Nuts",
    title: "SKINTOP® Cable glands and lock nuts",
    description: "Oil-resistant plastic and polyamide cable glands and counter nuts in Metric and PG sizes for maximum strain relief.",
    usedIn: "Control boxes, junction boxes, machine housings",
    icon: "ShieldCheck",
    productsCount: 24
  },
  {
    id: "cable-protective",
    name: "Cable Protective",
    title: "SILVYN® Protective Conduits and Fittings",
    description: "Parallel corrugated conduit and PG threaded conduit fittings for robust mechanical and environmental cable protection.",
    usedIn: "Cable routing in machines, panels and plants",
    icon: "Layers",
    productsCount: 12
  },
  {
    id: "cabinet-single-core",
    name: "Cabinet Single core",
    title: "ÖLFLEX® UNIPLUS Control cabinet single cores",
    description: "ISI-marked, PVC-insulated with up to 1100V voltage, available in standard FR and Flame Retardant Low Smoke (FRLS).",
    usedIn: "Control panels, switchboards, motor starters",
    icon: "Cpu",
    productsCount: 12
  },
  {
    id: "domestic-housing-wire",
    name: "Domestic/Housing Wire",
    title: "ÖLFLEX® Infra FRLS Domestic and Housing Wire",
    description: "ISI-marked, PVC-insulated with up to 1100V voltage with Flame Retardant Low Smoke.",
    usedIn: "Homes, apartments, offices, commercial complexes",
    icon: "Home",
    productsCount: 6
  }
];

export const eatonCategories = [
  {
    id: "contactors",
    name: "Contactors",
    title: "Eaton DILM Contactors & Motor Starters",
    description: "Electrically operated switches that start and stop motors and heavy loads from a control signal. Used with overload relays to build motor starters.",
    usedIn: "Pumps, compressors, fans, conveyors, HVAC systems",
    icon: "Cpu",
    productsCount: 4
  },
  {
    id: "mcb-mpcb-mccb",
    name: "MCB, MPCB and MCCB",
    title: "Eaton Circuit Breakers (MCB, MPCB, MCCB)",
    description: "MCBs protect final circuits, MPCBs protect motors from overload and short circuit, and MCCBs protect larger feeders and distribution boards.",
    usedIn: "Distribution boards, motor feeders, control panels",
    icon: "ShieldCheck",
    productsCount: 4
  },
  {
    id: "acb",
    name: "ACB",
    title: "Eaton IZMX Air Circuit Breakers",
    description: "High-current breakers for main incomers and bus couplers. Adjustable trip units let you set protection to suit the installation.",
    usedIn: "Main LT panels, power centres, heavy industrial plants",
    icon: "Zap",
    productsCount: 3
  },
  {
    id: "vcb",
    name: "VCB",
    title: "Eaton Medium Voltage Vacuum Circuit Breakers",
    description: "Medium-voltage breakers that interrupt fault current inside a sealed vacuum interrupter. Reliable, compact and low on maintenance.",
    usedIn: "Substations, HT panels, MV switchgear",
    icon: "Layers",
    productsCount: 2
  },
  {
    id: "bussmann-fuse",
    name: "Bussmann® Fuses",
    title: "Bussmann® High Speed & Industrial Fuses",
    description: "Current-limiting fuses that clear short circuits and overloads fast to protect cables, drives and equipment from damage.",
    usedIn: "Panels, drives, semiconductor & power distribution",
    icon: "Flame",
    productsCount: 4
  },
  {
    id: "ups",
    name: "Single / 3-Phase UPS",
    title: "Eaton Uninterruptible Power Supply (UPS)",
    description: "Backup power that keeps equipment running through outages and smooths out voltage problems. Single-phase for offices and IT, three-phase for larger loads.",
    usedIn: "Offices, servers, data rooms, hospital, process industry",
    icon: "BatteryCharging",
    productsCount: 3
  }
];

export const partexCategories = [
  {
    id: "marking-machines",
    name: "Marking Machines",
    title: "Partex Industrial Marking Machines & Printers",
    description: "Desktop machines that print text and codes onto marker sleeves, tags and labels, so every wire and cable can be tagged on site in minutes.",
    usedIn: "Panel shops, workshops, site installations",
    icon: "Printer",
    productsCount: 3
  },
  {
    id: "cable-wire-markers",
    name: "Cable and Wire Markers",
    title: "Partex Slide-on & Snap-on Wire Markers",
    description: "Markers that identify wires, cables and bundles. Slide-on, clip-on or tie-on markers that stay readable and in place for the life of the installation.",
    usedIn: "Control panels, machine wiring, terminal blocks, cable trays",
    icon: "Tag",
    productsCount: 4
  },
  {
    id: "cable-ties",
    name: "Cable Ties",
    title: "Partex Nylon & Stainless Steel Cable Ties",
    description: "Nylon cable ties in standard and heavy-duty sizes, plus stainless steel fixings that bundle cables neatly and hold them securely.",
    usedIn: "Panels, trays, conduits, outdoor & marine routes",
    icon: "Link",
    productsCount: 4
  },
  {
    id: "accessories",
    name: "Accessories",
    title: "Partex Fixing Accessories & Mounts",
    description: "Self-adhesive mounting bases, tie tensioning guns, cable clamps and fixings for clean and secure wire routing.",
    usedIn: "Control panels, enclosures, cable trays",
    icon: "Wrench",
    productsCount: 3
  },
  {
    id: "customised-labels",
    name: "Customised Labels",
    title: "Partex Component & Terminal Block Labels",
    description: "Clear pre-printed and printable labels that identify devices, terminals and equipment on rails and panel fronts, in sharp readable print.",
    usedIn: "Switchboards, MCC panels, DIN-rail equipment",
    icon: "FileText",
    productsCount: 3
  },
  {
    id: "heat-shrink-tubes",
    name: "Heat Shrink Tubes",
    title: "Partex Heat Shrinkable Tubing",
    description: "Heat shrink tubing that insulates joints, seals cable ends and adds strain relief, mechanical and electrical protection.",
    usedIn: "Cable terminations, wire splices, electrical repairs",
    icon: "Layers",
    productsCount: 3
  }
];

export const mennekesCategories = [
  {
    id: "cee-panel-receptacles",
    name: "CEE Panel Mounted Receptacles",
    title: "MENNEKES CEE Panel Mounted Receptacles",
    description: "Industrial sockets that mount into panel and machine cut-outs. A sprung lid keeps dust and water out when no plug is in.",
    usedIn: "Machines, control panels, workshops, factory floors",
    icon: "Plug",
    productsCount: 4
  },
  {
    id: "cee-plugs",
    name: "CEE Plugs",
    title: "MENNEKES PowerTOP® & ProTOP® Industrial Plugs",
    description: "Heavy-duty plugs that connect a cable to a CEE socket. Colour-coded by voltage, so the right plug meets the right socket.",
    usedIn: "Mobile equipment, tools, pumps, construction site feeds",
    icon: "Zap",
    productsCount: 4
  },
  {
    id: "cee-connectors",
    name: "CEE Plugs and Connectors",
    title: "MENNEKES CEE Couplers & Extension Connectors",
    description: "Plugs at the equipment end and connectors at the end of extension leads, so three-phase supply can be extended and moved safely.",
    usedIn: "Extension leads, outdoor events, construction sites",
    icon: "Link",
    productsCount: 3
  },
  {
    id: "fused-switched-receptacles",
    name: "CEE Receptacles – Fused & Switched",
    title: "MENNEKES DUO Switched & Interlocked Receptacles",
    description: "Sockets with a built-in fuse or switch. The mechanical interlock lets a plug be inserted or removed only when the power is off.",
    usedIn: "Plant rooms, workshops, industrial halls, hazardous areas",
    icon: "ShieldCheck",
    productsCount: 3
  },
  {
    id: "panel-inlets",
    name: "CEE Panel Mounted Inlets",
    title: "MENNEKES CEE Panel Mounted Inlets",
    description: "Plug-style inlets fitted into machines and panels, so equipment can be powered by a plug-in connector and relocated fast.",
    usedIn: "Machines, generators, mobile distribution units",
    icon: "Cpu",
    productsCount: 3
  },
  {
    id: "amaxx-boards",
    name: "AMAXX Modular Distribution Boards",
    title: "MENNEKES AMAXX® Modular Distribution Boards",
    description: "Ready-to-connect distribution boards that combine CEE sockets, protective MCBs/RCDs and rugged enclosures in one pre-tested unit.",
    usedIn: "Construction sites, automotive factories, event arenas",
    icon: "Layers",
    productsCount: 3
  }
];

export const alliedCategories = [
  {
    id: "armoured-cables",
    name: "LT/HT Armoured or Unarmoured Cables",
    title: "Armoured & Unarmoured LT/HT Power Cables",
    description: "Underground XLPE and PVC insulated heavy-duty armoured cables designed for severe mechanical environments and long-term durability.",
    usedIn: "Main power intake, substations, underground feeds, factories",
    icon: "Zap",
    productsCount: 4
  },
  {
    id: "earthing-kits",
    name: "Earthing Kits",
    title: "Chemical Earthing Electrodes & Copper Bonded Rods",
    description: "Maintenance-free copper bonded earth electrodes and conductive back-fill compounds to protect life and heavy industrial machinery.",
    usedIn: "Transformer earthing, data centres, factories, buildings",
    icon: "ShieldCheck",
    productsCount: 3
  },
  {
    id: "repair-tools",
    name: "Repair Tools",
    title: "1000V VDE Insulated Electrician Tools & Flight Cases",
    description: "1000V rated screwdrivers, ratchet crimping pliers, wire strippers, and heavy-duty cable cutters in rugged flight cases.",
    usedIn: "Panel building, field maintenance, industrial installation",
    icon: "Wrench",
    productsCount: 3
  },
  {
    id: "office-lighting",
    name: "Office Lighting Systems",
    title: "Commercial & Industrial Architectural LED Lighting",
    description: "Low-glare 2x2 ceiling LED panels, industrial battens, and energy-saving high bays for modern commercial workspaces and warehouses.",
    usedIn: "Corporate offices, warehouses, conference rooms, cleanrooms",
    icon: "Layers",
    productsCount: 3
  }
];

export const initialBrandCategories = {
  lapp: lappCategories,
  eaton: eatonCategories,
  partex: partexCategories,
  mennekes: mennekesCategories,
  allied: alliedCategories
};
