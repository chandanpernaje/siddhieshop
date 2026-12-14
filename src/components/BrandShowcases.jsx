import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage';

const LAPP_CARDS = [
  {
    title: 'ÖLFLEX®',
    subtitle: 'Power and control cables',
    desc: 'Flexible, oil-resistant cables for power and control signals in machines, production lines, and automation.',
    usedIn: 'Machine tools, conveyors, robotics, panels',
    img: '/assets/products/hd_lapp_1.png',
    categoryId: 'power-and-control-cables'
  },
  {
    title: 'UNITRONIC®',
    subtitle: 'Data & Communication',
    desc: 'Shielded and unshielded cables for fast, interference-free data transmission per DIN 47100 colour code.',
    usedIn: 'Industrial networks, PLC and sensor wiring',
    img: '/assets/products/hd_lapp_2.png',
    categoryId: 'data-communication-systems'
  },
  {
    title: 'SKINTOP®',
    subtitle: 'Cable glands and lock nuts',
    desc: 'Cable glands that seal entries, hold cables firmly, and protect enclosures against dust, water, and strain.',
    usedIn: 'Control boxes, junction boxes, machine housings',
    img: '/assets/products/hd_lapp_3.png',
    categoryId: 'cable-glands-and-nuts'
  },
  {
    title: 'SILVYN®',
    subtitle: 'Rill conduits, supplied in rolls',
    desc: 'Corrugated flexible conduit protecting cables from abrasion, dust, impact, and bending; easy to cut and route.',
    usedIn: 'Cable routing in machines, panels and plants',
    img: '/assets/products/hd_lapp_4.png',
    categoryId: 'cable-protective'
  },
  {
    title: 'ÖLFLEX® UNIPLUS',
    subtitle: 'Control cabinet single cores',
    desc: 'Single-core flexible wires for control cabinets and switchgear, available in multiple colours for easy ID.',
    usedIn: 'Control panels, switchboards, motor starters',
    img: '/assets/products/hd_lapp_5.png',
    categoryId: 'cabinet-single-core'
  },
  {
    title: 'ÖLFLEX® UNIPLUS INFRA',
    subtitle: 'Domestic and housing wiring',
    desc: 'ISI-marked 1100V FRLS PVC wires that emit less smoke in fire and pull smoothly through building conduits.',
    usedIn: 'Homes, apartments, offices, shops',
    img: '/assets/products/hd_lapp_6.png',
    categoryId: 'domestic-housing-wire'
  }
];

const EATON_CARDS = [
  {
    title: 'Contactors',
    subtitle: 'Motor and load switching',
    desc: 'Electrically operated switches that start and stop motors and heavy loads from a control signal. Used with overload relays to build motor starters.',
    usedIn: 'Pumps, compressors, fans, conveyors',
    img: '/assets/products/eaton_1.png',
    categoryId: 'contactors'
  },
  {
    title: 'MCB, MPCB and MCCB',
    subtitle: 'Circuit breakers',
    desc: 'MCBs protect final circuits, MPCBs protect motors from overload and short circuit, and MCCBs protect larger feeders and distribution boards.',
    usedIn: 'Distribution boards, motor feeders, control panels',
    img: '/assets/products/eaton_2.png',
    categoryId: 'mcb-mpcb-mccb'
  },
  {
    title: 'ACB',
    subtitle: 'Air circuit breakers',
    desc: 'High-current breakers for main incomers and bus couplers. Adjustable trip units let you set protection to suit the installation.',
    usedIn: 'Main LT panels, power centres, large plants',
    img: '/assets/products/eaton_3.png',
    categoryId: 'acb'
  },
  {
    title: 'VCB',
    subtitle: 'Vacuum circuit breakers',
    desc: 'Medium-voltage breakers that interrupt fault current inside a sealed vacuum interrupter. Reliable, compact and low on maintenance.',
    usedIn: 'Substations, HT panels, MV switchgear',
    img: '/assets/products/eaton_4.png',
    categoryId: 'vcb'
  },
  {
    title: 'Bussmann® Fuses',
    subtitle: 'Fuses and fuse holders',
    desc: 'Current-limiting fuses that clear short circuits and overloads fast to protect cables, drives and equipment from damage.',
    usedIn: 'Panels, drives, power distribution',
    img: '/assets/products/eaton_5.png',
    categoryId: 'bussmann-fuse'
  },
  {
    title: 'Single / 3-Phase UPS',
    subtitle: 'Uninterruptible power supply',
    desc: 'Backup power that keeps equipment running through outages and smooths out voltage problems. Single-phase for offices and IT, three-phase for larger loads.',
    usedIn: 'Offices, servers, data rooms, industry',
    img: '/assets/products/eaton_6.png',
    categoryId: 'ups'
  }
];

const PARTEX_CARDS = [
  {
    title: 'Marking Machines',
    subtitle: 'Printers for markers and labels',
    desc: 'Desktop machines that print text and codes onto marker sleeves, tags and labels, so every wire and cable can be tagged on site in minutes.',
    usedIn: 'Panel shops, workshops, site installations',
    img: '/assets/products/partex_1.png',
    categoryId: 'marking-machines'
  },
  {
    title: 'Cable Markers',
    subtitle: 'PM, PTM, CMZ, PKS',
    desc: 'Markers that identify larger cables and bundles. They clip or tie on, and stay readable and in place for the life of the installation.',
    usedIn: 'Cable trays, switchgear, plants and ships',
    img: '/assets/products/partex_2.png',
    categoryId: 'cable-wire-markers'
  },
  {
    title: 'Wire Markers',
    subtitle: 'PY, PZ, PTZ+, PCT',
    desc: 'Slide-on and snap-on markers that number single wires at the terminal, so circuits are easy to trace, test and repair.',
    usedIn: 'Control panels, machine wiring, terminal blocks',
    img: '/assets/products/partex_3.png',
    categoryId: 'cable-wire-markers'
  },
  {
    title: 'Component Markers',
    subtitle: 'Markers for devices and panels',
    desc: 'Clear labels that identify devices, terminals and equipment on rails and panel fronts, in readable print.',
    usedIn: 'Switchboards, MCC panels, DIN-rail equipment',
    img: '/assets/products/partex_4.png',
    categoryId: 'customised-labels'
  },
  {
    title: 'Cable Ties and Fixings',
    subtitle: 'Ties, clips and mounts',
    desc: 'Nylon cable ties in standard and heavy-duty sizes, plus fixings that bundle cables neatly and hold them securely.',
    usedIn: 'Panels, trays, conduits, outdoor routes',
    img: '/assets/products/partex_5.png',
    categoryId: 'cable-ties'
  },
  {
    title: 'Cable Accessories & Heat Shrink',
    subtitle: 'Protection and insulation',
    desc: 'Heat shrink tubing and cable accessories that insulate joints, seal cable ends and add strain relief and protection.',
    usedIn: 'Cable terminations, splices, repairs',
    img: '/assets/products/partex_6.png',
    categoryId: 'heat-shrink-tubes'
  }
];

const MENNEKES_CARDS = [
  {
    title: 'CEE Panel Mounted Receptacles',
    subtitle: 'Sockets for panels and machines',
    desc: 'Industrial sockets that mount into panel and machine cut-outs. A sprung lid keeps dust and water out when no plug is in.',
    usedIn: 'Machines, control panels, workshops',
    img: '/assets/products/mennekes_1.png',
    categoryId: 'cee-panel-receptacles'
  },
  {
    title: 'CEE Plugs',
    subtitle: 'Industrial plugs',
    desc: 'Heavy-duty plugs that connect a cable to a CEE socket. Colour-coded by voltage, so the right plug meets the right socket.',
    usedIn: 'Tools, pumps, site equipment',
    img: '/assets/products/mennekes_2.png',
    categoryId: 'cee-plugs'
  },
  {
    title: 'CEE Plugs and Connectors',
    subtitle: 'Plugs with matching connectors',
    desc: 'Plugs at the equipment end and connectors at the end of extension leads, so three-phase supply can be extended and moved easily.',
    usedIn: 'Extension leads, events, construction sites',
    img: '/assets/products/mennekes_3.png',
    categoryId: 'cee-connectors'
  },
  {
    title: 'CEE Receptacles – Fused & Switched',
    subtitle: 'Receptacles with built-in protection',
    desc: 'Sockets with a built-in fuse or switch. The interlock lets a plug be inserted or removed only when the supply is switched off.',
    usedIn: 'Plant rooms, workshops, industrial halls',
    img: '/assets/products/mennekes_4.png',
    categoryId: 'fused-switched-receptacles'
  },
  {
    title: 'CEE Panel Mounted Inlets',
    subtitle: 'Inlets for equipment',
    desc: 'Plug-style inlets fitted into machines and panels, so equipment can be powered by a plug-in connector and moved or replaced quickly.',
    usedIn: 'Machines, generators, mobile equipment',
    img: '/assets/products/mennekes_5.png',
    categoryId: 'panel-inlets'
  },
  {
    title: 'AMAXX Modular Distribution Boards',
    subtitle: 'Modular distribution boards',
    desc: 'Ready-to-connect distribution boards that combine CEE sockets, protective devices and enclosures in one unit, built to suit the job.',
    usedIn: 'Construction sites, factories, events',
    img: '/assets/products/mennekes_6.png',
    categoryId: 'amaxx-boards'
  }
];

const ALLIED_CARDS = [
  {
    title: 'LT/HT Armoured / Unarmoured Cables',
    subtitle: 'Power distribution cables',
    desc: 'Underground XLPE and PVC insulated armoured cables designed for severe mechanical environments and long-term durability.',
    usedIn: 'Main power intake, substations, underground feeds',
    img: '/assets/products/allied_armoured_cables.png',
    categoryId: 'armoured-cables'
  },
  {
    title: 'Earthing Kits',
    subtitle: 'Chemical electrodes & copper rods',
    desc: 'Maintenance-free copper bonded earth electrodes and conductive back-fill compounds to protect life and heavy industrial machinery.',
    usedIn: 'Transformer earthing, data centres, factories',
    img: '/assets/products/allied_earthing_kits.png',
    categoryId: 'earthing-kits'
  },
  {
    title: 'Repair Tools',
    subtitle: 'Insulated & VDE certified tools',
    desc: '1000V rated screwdrivers, ratchet crimping pliers, wire strippers, and cable cutters in rugged flight cases.',
    usedIn: 'Panel building, field maintenance, installation',
    img: '/assets/products/allied_repair_tools.png',
    categoryId: 'repair-tools'
  },
  {
    title: 'Office Lighting Systems',
    subtitle: 'Architectural & Commercial LEDs',
    desc: 'Low-glare 2x2 ceiling LED panels, industrial battens, and energy-saving high bays for modern commercial workspaces.',
    usedIn: 'Corporate offices, warehouses, conference rooms',
    img: '/assets/products/allied_office_lighting.png',
    categoryId: 'office-lighting'
  }
];

export default function BrandShowcases({ onSelectBrand, onSelectCategory }) {
  const sectionRefs = useRef([]);
  const wheelStateRef = useRef({ lockUntil: 0, lastEventAt: 0, lastAbsDelta: 0, lastDir: 0 });

  useEffect(() => {
    const onWheel = (e) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (e.ctrlKey || Math.abs(e.deltaY) < 6 || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;

      const targetEl = e.target instanceof Element ? e.target : null;
      if (targetEl?.closest('input, textarea, select, [role="dialog"], [role="menu"], .fixed, .overflow-y-auto, .no-section-snap')) {
        return;
      }

      const sections = sectionRefs.current.filter(Boolean);
      if (sections.length === 0) return;

      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom || 64;
      const stickyTop = headerBottom + 8;
      const firstRect = sections[0].getBoundingClientRect();
      const lastRect = sections[sections.length - 1].getBoundingClientRect();

      if (firstRect.top > stickyTop + 220) return;
      if (lastRect.bottom < stickyTop + 40) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      let activeIdx = -1;
      for (let i = 0; i < sections.length; i += 1) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= stickyTop + 180 && rect.bottom > stickyTop + 16) {
          activeIdx = i;
          break;
        }
      }

      let targetIdx = -1;
      if (activeIdx === -1) {
        if (dir > 0 && firstRect.top > stickyTop + 180 && firstRect.top <= window.innerHeight * 0.65) {
          targetIdx = 0;
        } else {
          return;
        }
      } else if (dir > 0) {
        if (activeIdx >= sections.length - 1) return;
        if (window.scrollY >= maxScroll - 4) return;
        if (sections[activeIdx].getBoundingClientRect().bottom > window.innerHeight + 60) return;
        targetIdx = activeIdx + 1;
      } else {
        const activeTop = sections[activeIdx].getBoundingClientRect().top;
        if (activeTop < stickyTop - 36) {
          targetIdx = activeIdx;
        } else if (activeIdx > 0) {
          targetIdx = activeIdx - 1;
        } else {
          return;
        }
      }

      const targetRect = sections[targetIdx].getBoundingClientRect();
      const targetY = Math.max(0, Math.min(maxScroll, Math.round(window.scrollY + targetRect.top - stickyTop)));
      if (Math.abs(targetY - window.scrollY) < 6) return;

      const now = performance.now();
      const absDelta = Math.abs(e.deltaY);
      const state = wheelStateRef.current;
      const dt = now - state.lastEventAt;
      const sameDir = dir === state.lastDir;
      const isMomentumTail = sameDir && dt < 110 && absDelta <= state.lastAbsDelta + 6;
      state.lastEventAt = now;
      state.lastAbsDelta = absDelta;
      state.lastDir = dir;

      if ((now < state.lockUntil && sameDir) || isMomentumTail) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      state.lockUntil = now + 460;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);

  const renderSection = ({
    sectionIndex,
    title,
    accentBarBg,
    headerBg,
    titleTextColor = 'text-slate-900',
    brandLogoImg,
    fallbackLogoImg,
    aboutLabel,
    aboutText,
    brandId,
    cards,
    cardBorderColor,
    titleColor = 'text-slate-900',
    exploreColor = 'text-[#C9252C]',
    ctaBg = 'bg-slate-50 group-hover:bg-slate-900 group-hover:text-white',
    imageContain = false
  }) => (
    <section
      ref={(el) => {
        sectionRefs.current[sectionIndex] = el;
      }}
      id={`brand-${brandId}`}
      className="w-full bg-white rounded-xl border border-gray-200/90 shadow-2xs hover:shadow-md transition-shadow duration-200 overflow-hidden scroll-mt-[68px]"
    >
      <div className={`h-1 w-full ${accentBarBg}`} />
      <div className={`${headerBg} ${titleTextColor} px-4 sm:px-5 py-2 border-b border-gray-100 flex items-center justify-between gap-3`}>
        <div className="flex items-center gap-3 min-w-0">
          {brandLogoImg && (
            <div className="bg-white px-2.5 py-1 rounded-lg border border-gray-200/80 shadow-2xs flex items-center justify-center shrink-0 h-7 sm:h-8">
              <SmartImage
                src={brandLogoImg}
                fallbackSrc={fallbackLogoImg}
                alt={`${title} logo`}
                className="h-4.5 sm:h-5.5 w-auto max-w-[100px] object-contain"
              />
            </div>
          )}
          <h3 className="text-base sm:text-lg font-black tracking-tight truncate">{title}</h3>
        </div>
        <button
          type="button"
          onClick={() => onSelectBrand(brandId)}
          className={`text-xs font-extrabold ${exploreColor} bg-white hover:bg-slate-50 border border-gray-200 hover:border-current px-3 py-1.5 rounded-lg shadow-2xs transition-all flex items-center gap-1 shrink-0 cursor-pointer`}
        >
          <span>Shop all {title.replace(/ Products.*$/, '')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="px-4 sm:px-5 py-1.5 border-b border-gray-100 bg-[#F8F9FB]">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2.5">
          <span className="text-[10px] font-black text-slate-700 uppercase tracking-wider shrink-0">
            {aboutLabel}:
          </span>
          <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">{aboutText}</p>
        </div>
      </div>

      <div className="p-2.5 sm:p-3">
        <div
          className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-2.5 pt-0.5 pb-1 -mt-0.5 no-scrollbar lg:grid lg:overflow-visible lg:pt-0 lg:pb-0 lg:mt-0 ${
            cards.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'
          }`}
        >
          {cards.map((card, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (card.categoryId && onSelectCategory) {
                  onSelectCategory(brandId, card.categoryId);
                } else if (onSelectBrand) {
                  onSelectBrand(brandId);
                }
              }}
              className={`w-[215px] sm:w-[225px] lg:w-auto shrink-0 lg:shrink snap-start self-stretch lg:h-full bg-white rounded-xl ${cardBorderColor} transition-all duration-200 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 flex flex-col text-left overflow-hidden cursor-pointer group`}
            >
              <div
                className={`w-full h-[110px] sm:h-[114px] lg:h-[112px] xl:h-[124px] ${
                  imageContain ? 'bg-white p-1.5' : 'bg-slate-50'
                } relative overflow-hidden border-b border-gray-100 flex items-center justify-center shrink-0`}
              >
                <SmartImage
                  src={card.img}
                  alt={card.title}
                  loading="eager"
                  decoding="async"
                  className={`w-full h-full ${
                    imageContain ? 'object-contain' : 'object-cover'
                  } object-center block transition-transform duration-300 group-hover:scale-[1.04]`}
                />
                <span className="absolute left-1.5 top-1.5 rounded bg-white/95 border border-gray-200/80 px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-slate-600 shadow-2xs">
                  Product range
                </span>
              </div>
              <div className="p-2.5 flex flex-col flex-1 bg-white">
                <div className="flex-1">
                  <h4 className={`text-xs sm:text-[13px] font-black ${titleColor} group-hover:underline transition-colors leading-snug`}>
                    {card.title}
                  </h4>
                  <p className="text-[10px] font-bold text-slate-700 mt-0.5 leading-snug">{card.subtitle}</p>
                  <p className="text-[10px] sm:text-[10.5px] text-slate-600 leading-snug mt-1 line-clamp-3">{card.desc}</p>
                </div>
                <div className="pt-2 border-t border-gray-100 mt-2 flex flex-col">
                  <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    Common applications
                  </span>
                  <p className="text-[9px] sm:text-[9.5px] font-semibold text-slate-700 mt-0.5 leading-snug line-clamp-2 min-h-[26px]">
                    {card.usedIn}
                  </p>
                  <span className={`mt-2 w-full rounded-lg px-2.5 py-1.5 inline-flex items-center justify-between text-[10px] font-extrabold transition-colors ${ctaBg}`}>
                    <span>Browse range</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className="w-full px-3 sm:px-6 md:px-8 pt-0.5 pb-3 space-y-2">
      {renderSection({
        sectionIndex: 0,
        title: 'LAPP Products',
        accentBarBg: 'bg-[#FF5900]',
        headerBg: 'bg-gradient-to-r from-orange-50/90 via-white to-white',
        brandLogoImg: '/assets/logos/lapp_original.png',
        fallbackLogoImg: '/assets/logos/lapp_clean.png',
        aboutLabel: 'About LAPP',
        aboutText:
          "Founded in 1959 in Stuttgart, Germany, LAPP is a family-owned global pioneer in integrated cable and connection technology. It invented ÖLFLEX®, the world's first branded cable. Its range covers power and control cables, data cables, cable glands, protective conduits and single-core wires, so one supplier can handle machines, control panels, networks and building wiring.",
        brandId: 'lapp',
        cards: LAPP_CARDS,
        cardBorderColor: 'border border-gray-200/95 hover:border-[#FF5900]',
        titleColor: 'text-[#FF5900]',
        exploreColor: 'text-[#FF5900]',
        ctaBg: 'bg-orange-50/80 text-[#FF5900] group-hover:bg-[#FF5900] group-hover:text-white'
      })}
      {renderSection({
        sectionIndex: 1,
        title: 'Eaton Products',
        accentBarBg: 'bg-[#0065B3]',
        headerBg: 'bg-gradient-to-r from-blue-50/90 via-white to-white',
        brandLogoImg: '/assets/logos/eaton_clean.png',
        aboutLabel: 'About Eaton',
        aboutText:
          'Eaton is a global intelligent power management company, headquartered in Dublin, Ireland, with roots going back to 1911. It makes electrical, industrial and mobility products that help people use power more safely, reliably and efficiently. Its electrical range covers switching, protection, backup power and distribution, from a single motor starter to a full substation.',
        brandId: 'eaton',
        cards: EATON_CARDS,
        cardBorderColor: 'border border-gray-200/95 hover:border-[#0065B3]',
        titleColor: 'text-[#0065B3]',
        exploreColor: 'text-[#0065B3]',
        ctaBg: 'bg-blue-50/80 text-[#0065B3] group-hover:bg-[#0065B3] group-hover:text-white',
        imageContain: true
      })}
      {renderSection({
        sectionIndex: 2,
        title: 'Partex Products',
        accentBarBg: 'bg-slate-700',
        headerBg: 'bg-gradient-to-r from-slate-100/95 via-white to-white',
        brandLogoImg: '/assets/logos/partex_clean.png',
        aboutLabel: 'About Partex',
        aboutText:
          'Partex is a specialist in cable and wire identification. Its range covers markers, marking machines and the fixings and accessories used to label, organise and protect cables. Clear marking makes an installation faster to build and easier to test, maintain and repair, from a single control panel to a whole plant.',
        brandId: 'partex',
        cards: PARTEX_CARDS,
        cardBorderColor: 'border border-gray-200/95 hover:border-slate-500',
        titleColor: 'text-slate-800',
        exploreColor: 'text-slate-800',
        ctaBg: 'bg-slate-100 text-slate-800 group-hover:bg-slate-800 group-hover:text-white',
        imageContain: true
      })}
      {renderSection({
        sectionIndex: 3,
        title: 'Mennekes Products',
        accentBarBg: 'bg-[#D71920]',
        headerBg: 'bg-gradient-to-r from-rose-50/90 via-white to-white',
        brandLogoImg: '/assets/logos/mennekes_clean.png',
        aboutLabel: 'About Mennekes',
        aboutText:
          'Mennekes is a family-owned German maker of industrial plugs, sockets and connectors, based in Kirchhundem. Its CEE range is a standard choice for connecting three-phase power on machines, building sites and in factories. Every product is built for tough conditions, with protection against dust and water and colour coding that helps people connect the right supply.',
        brandId: 'mennekes',
        cards: MENNEKES_CARDS,
        cardBorderColor: 'border border-gray-200/95 hover:border-[#D71920]',
        titleColor: 'text-[#D71920]',
        exploreColor: 'text-[#D71920]',
        ctaBg: 'bg-rose-50/80 text-[#D71920] group-hover:bg-[#D71920] group-hover:text-white',
        imageContain: true
      })}
      {renderSection({
        sectionIndex: 4,
        title: 'Allied Products & Solutions',
        accentBarBg: 'bg-[#7E22CE]',
        headerBg: 'bg-gradient-to-r from-purple-50/90 via-white to-white',
        brandLogoImg: '/assets/logos/allied_clean.png',
        aboutLabel: 'About Siddhi Allied',
        aboutText:
          'Along with our premium international brands, Siddhi Kabel Corporation Pvt Ltd supplies heavy-duty power cables, advanced chemical earthing protection, VDE electrician repair toolkits, and energy-efficient architectural lighting systems directly from our Bengaluru facility.',
        brandId: 'allied',
        cards: ALLIED_CARDS,
        cardBorderColor: 'border border-gray-200/95 hover:border-[#7E22CE]',
        titleColor: 'text-[#7E22CE]',
        exploreColor: 'text-[#7E22CE]',
        ctaBg: 'bg-purple-50/80 text-[#7E22CE] group-hover:bg-[#7E22CE] group-hover:text-white',
        imageContain: true
      })}
    </div>
  );
}
