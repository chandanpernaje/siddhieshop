import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  FileText,
  Sparkles,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import SmartImage from './SmartImage';

const SLIDES = [
  {
    id: 'lapp',
    brandName: 'LAPP',
    eyebrow: 'Authorized LAPP Distributor',
    rangesHeading: 'LAPP PRODUCT RANGES',
    logoImg: '/assets/logos/lapp_clean.png',
    headline: 'Cable and connectivity for every production line',
    subheadline:
      'Power every process. Connect every signal. Explore LAPP’s cable and connectivity range for industrial equipment, control panels and building installations.',
    primaryBtn: 'Browse LAPP Catalog',
    secondaryBtn: 'Enquiry / Get a Quote',
    adHighlight: 'Ex-Stock Bengaluru · Same-Day Dispatch',
    adSub: '40,000+ global SKUs · VDE & BIS certified',
    productHeroImg: '/assets/products/lapp_hero.png',
    fallbackHeroImg: '/assets/products/lapp_1.png',
    theme: {
      bg: 'from-orange-50/95 via-white to-red-50/75',
      border: 'border-orange-200/90',
      eyebrowBg: 'bg-orange-100/90 text-orange-900 border-orange-200',
      barColor: 'bg-[#FF5900]',
      tabActive: 'bg-[#FF5900] text-white border-[#FF5900]',
      adBadge: 'bg-[#FF5900] text-white'
    },
    highlights: ['Power & control', 'Data & communication', 'Cable glands', 'Industrial connectors'],
    tags: [
      { label: 'ÖLFLEX® · Power & control cables', categoryId: 'power-and-control-cables' },
      { label: 'UNITRONIC® · Data & bus cables', categoryId: 'data-communication-systems' },
      { label: 'SILVYN® · Cable protection & guiding systems', categoryId: 'cable-protective' },
      { label: 'ÖLFLEX® UNIPLUS · Single-core cables for industry & buildings', categoryId: 'cabinet-single-core' },
      { label: 'SKINTOP® · Cable glands', categoryId: 'cable-glands-and-nuts' },
      { label: 'EPIC® · Industrial connectors', categoryId: 'power-and-control-cables' }
    ]
  },
  {
    id: 'eaton',
    brandName: 'EATON',
    eyebrow: 'Authorized Eaton Distributor',
    rangesHeading: 'EATON PRODUCT RANGES',
    logoImg: '/assets/logos/eaton_clean.png',
    headline: 'Control every circuit with confidence.',
    subheadline:
      'Control, protect and isolate equipment with Eaton’s industrial switchgear and control products—from motor protection and contactors to pushbuttons and switch-disconnectors for machinery, panels and production lines.',
    primaryBtn: 'Browse Eaton Catalog',
    secondaryBtn: 'Enquiry / Get a Quote',
    adHighlight: 'OEM Switchgear & Motor Control',
    adSub: 'NZM MCCB · DILM Contactors · Bussmann Fuses',
    productHeroImg: '/assets/products/eaton_hero.png',
    fallbackHeroImg: '/assets/products/eaton_1.png',
    theme: {
      bg: 'from-blue-50/95 via-white to-sky-100/75',
      border: 'border-blue-200/90',
      eyebrowBg: 'bg-blue-100/90 text-blue-900 border-blue-200',
      barColor: 'bg-[#0065B3]',
      tabActive: 'bg-[#0065B3] text-white border-[#0065B3]',
      adBadge: 'bg-[#0065B3] text-white'
    },
    highlights: ['Circuit protection', 'Motor control', 'Switchgear', 'Backup power'],
    tags: [
      { label: 'Switchgear & motor-protection circuit breakers', categoryId: 'mcb-mpcb-mccb' },
      { label: 'Contactors & relays', categoryId: 'contactors' },
      { label: 'Switch-disconnectors & cam switches', categoryId: 'acb' },
      { label: 'Controllers & motor starters', categoryId: 'contactors' },
      { label: 'Pushbuttons & pilot devices', categoryId: 'bussmann-fuse' }
    ]
  },
  {
    id: 'partex',
    brandName: 'PARTEX',
    eyebrow: 'Authorized Partex Partner',
    rangesHeading: 'PARTEX PRODUCT RANGES',
    logoImg: '/assets/logos/partex_clean.png',
    headline: 'Make every wire easy to identify',
    subheadline:
      'Keep wiring clear from installation through maintenance. Partex marking solutions help identify cables, wires, terminals and components across control panels and industrial systems.',
    primaryBtn: 'Browse Partex Catalog',
    secondaryBtn: 'Enquiry / Get a Quote',
    adHighlight: 'Swedish Precision Marking Systems',
    adSub: 'Promark printers · Sleeves · UV cable ties',
    productHeroImg: '/assets/products/partex_hero.png',
    fallbackHeroImg: '/assets/products/partex_1.png',
    theme: {
      bg: 'from-amber-50/95 via-white to-yellow-100/80',
      border: 'border-amber-200/90',
      eyebrowBg: 'bg-amber-100/90 text-amber-950 border-amber-300',
      barColor: 'bg-amber-500',
      tabActive: 'bg-amber-500 text-slate-950 border-amber-500',
      adBadge: 'bg-amber-500 text-slate-950'
    },
    highlights: ['Wire identification', 'Cable markers', 'Printing systems', 'Panel organisation'],
    tags: [
      { label: 'Cable & wire markers', categoryId: 'cable-wire-markers' },
      { label: 'Marking sleeves, profiles & labels', categoryId: 'customised-labels' },
      { label: 'Cable ties, fixings & accessories', categoryId: 'cable-ties' },
      { label: 'Terminal & component markers', categoryId: 'accessories' },
      { label: 'Printers & marking software', categoryId: 'marking-machines' }
    ]
  },
  {
    id: 'mennekes',
    brandName: 'MENNEKES',
    eyebrow: 'Authorized Mennekes Distributor',
    rangesHeading: 'MENNEKES PRODUCT RANGES',
    logoImg: '/assets/logos/mennekes_clean.png',
    headline: 'Reliable power connections where work happens',
    subheadline:
      'Connect machines and equipment with MENNEKES industrial plugs, sockets and distribution products for factories, workshops and demanding worksites.',
    primaryBtn: 'Browse Mennekes Catalog',
    secondaryBtn: 'Enquiry / Get a Quote',
    adHighlight: 'German IP44 / IP67 CEE Connectors',
    adSub: 'AMAXX® units · Interlocked safety sockets',
    productHeroImg: '/assets/products/mennekes_hero.png',
    fallbackHeroImg: '/assets/products/mennekes_1.png',
    theme: {
      bg: 'from-rose-50/95 via-white to-red-100/70',
      border: 'border-rose-200/90',
      eyebrowBg: 'bg-rose-100/90 text-rose-900 border-rose-200',
      barColor: 'bg-[#D71920]',
      tabActive: 'bg-[#D71920] text-white border-[#D71920]',
      adBadge: 'bg-[#D71920] text-white'
    },
    highlights: ['CEE plugs & sockets', 'IP44 / IP67 options', 'Machine connections', 'Power distribution'],
    tags: [
      { label: 'CEE plugs & connectors', categoryId: 'cee-plugs' },
      { label: 'Interlocked switch-socket combinations', categoryId: 'fused-switched-receptacles' },
      { label: 'Sockets & inlets', categoryId: 'panel-inlets' },
      { label: 'Industrial distribution units', categoryId: 'amaxx-boards' }
    ]
  },
  {
    id: 'allied',
    brandName: 'ALLIED PRODUCTS & SERVICES',
    eyebrow: 'Authorized Industrial Stockist',
    rangesHeading: 'ALLIED PRODUCTS & SERVICES PRODUCT RANGES',
    logoImg: '/assets/logos/allied_clean.png',
    headline: 'More than cables. Support for the whole project.',
    subheadline:
      'Five core areas for plants and projects: earthing, LED retrofits, LT & HT cables with laying and termination, MRO (Maintenance, Repair, and Overhaul) support, and industrial electrical consumables and equipment.',
    primaryBtn: 'Browse Allied Catalog',
    secondaryBtn: 'Enquiry / Get a Quote',
    adHighlight: 'End-to-End Plant & MRO Supply',
    adSub: 'Earthing · LED retrofits · LT/HT laying & termination',
    productHeroImg: '/assets/products/allied_hero.png',
    fallbackHeroImg: '/assets/products/allied_armoured_cables.png',
    theme: {
      bg: 'from-purple-50/95 via-white to-violet-100/70',
      border: 'border-purple-200/90',
      eyebrowBg: 'bg-purple-100/90 text-purple-900 border-purple-200',
      barColor: 'bg-[#7E22CE]',
      tabActive: 'bg-[#7E22CE] text-white border-[#7E22CE]',
      adBadge: 'bg-[#7E22CE] text-white'
    },
    highlights: ['LT / HT cables', 'Earthing solutions', 'Project supply', 'MRO support'],
    tags: [
      { label: 'Grounding or Earthing Solutions', categoryId: 'earthing-kits' },
      { label: 'Industrial LED Retrofits', categoryId: 'office-lighting' },
      { label: 'LT & HT Armoured and Unarmoured Cables (supply, laying & termination)', categoryId: 'armoured-cables' },
      { label: 'MRO · Maintenance, Repair, and Overhaul', categoryId: 'repair-tools' },
      { label: 'Industrial Electrical Consumables & Equipment', categoryId: null }
    ]
  }
];

export default function HeroCarousel({ onExploreBrand, onSelectCategory, onOpenQuote }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slide = SLIDES[index];
  const progressPct = ((index + 1) / SLIDES.length) * 100;

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  return (
    <div className="relative w-full px-3 sm:px-6 md:px-8 pt-2 pb-1">
      <div
        className={`relative w-full rounded-xl overflow-hidden shadow-xs border ${slide.theme.border} bg-gradient-to-br ${slide.theme.bg} group transition-colors duration-500 flex flex-col justify-between px-4 sm:px-8 md:px-10 pt-4 pb-3 min-h-[285px] sm:min-h-[305px] lg:min-h-[345px]`}
      >
        <div className={`absolute top-0 left-0 right-0 h-1 ${slide.theme.barColor}`} />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-8 grow">
              <div className="flex-1 space-y-2.5 text-left max-w-2xl z-10 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="bg-white px-3 py-1.5 rounded-xl shadow-2xs border border-gray-200/90 flex items-center shrink-0">
                    {slide.id === 'lapp' ? (
                      <SmartImage
                        src="/assets/logos/lapp_original.png"
                        fallbackSrc="/assets/logos/lapp_clean.png"
                        alt="LAPP"
                        className="h-6 sm:h-7 w-auto object-contain"
                      />
                    ) : slide.id === 'allied' ? (
                      <svg
                        viewBox="0 0 185 28"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 sm:h-7 w-auto"
                        aria-label="ALLIED SERVICES"
                      >
                        <path d="M13 3L5 15h6.5L9.5 25l9-13H12l1-9z" fill="#7E22CE" />
                        <text
                          x="25"
                          y="20"
                          fill="#7E22CE"
                          fontFamily="Roboto, system-ui, sans-serif"
                          fontWeight="900"
                          fontSize="16"
                          letterSpacing="0.8"
                        >
                          ALLIED
                        </text>
                        <text
                          x="92"
                          y="20"
                          fill="#334155"
                          fontFamily="Roboto, system-ui, sans-serif"
                          fontWeight="700"
                          fontSize="14.5"
                          letterSpacing="0.6"
                        >
                          SERVICES
                        </text>
                      </svg>
                    ) : (
                      <SmartImage
                        src={slide.logoImg}
                        fallbackSrc="/assets/doc_images/image1.png"
                        alt={slide.brandName}
                        className="h-6 sm:h-7 w-auto object-contain block mix-blend-multiply"
                      />
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 w-fit rounded-full border px-2.5 py-1 text-[10px] font-extrabold tracking-wide ${slide.theme.eyebrowBg}`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {slide.eyebrow}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl xl:text-[34px] font-black text-slate-950 tracking-tight leading-[1.08] max-w-2xl">
                  {slide.headline}
                </h2>

                <p className="text-[13px] sm:text-sm text-slate-700 leading-relaxed font-medium max-w-xl">
                  {slide.subheadline}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {slide.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-full bg-white/85 border border-slate-200/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-slate-700 shadow-2xs"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onExploreBrand(slide.id)}
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm bg-[#C9252C] hover:bg-[#A31B21] text-white hover:-translate-y-0.5"
                  >
                    <span>{slide.primaryBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => (onOpenQuote ? onOpenQuote() : onExploreBrand(slide.id))}
                    className="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer bg-white hover:bg-slate-50 text-slate-800 border border-gray-300 shadow-2xs hover:-translate-y-0.5"
                  >
                    <FileText className="w-4 h-4 text-[#C9252C]" />
                    <span>{slide.secondaryBtn}</span>
                  </button>
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-center justify-center z-10 w-full sm:w-[290px] md:w-[280px] xl:w-[320px]">
                <div className="relative w-full rounded-2xl shadow-lg border border-white/95 bg-white/95 backdrop-blur-xs p-2.5 flex flex-col items-center justify-center">
                  <div className="w-full flex items-center justify-between gap-2 pb-1.5 mb-1 border-b border-gray-100">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full ${slide.theme.adBadge}`}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{slide.adHighlight}</span>
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">0{index + 1}/05</span>
                  </div>
                  <div className="w-full flex items-center justify-center bg-slate-50 rounded-xl overflow-hidden aspect-[4/3]">
                    <SmartImage
                      src={slide.productHeroImg}
                      fallbackSrc={slide.fallbackHeroImg}
                      alt={slide.headline}
                      className="w-full h-full rounded-xl object-contain transition-opacity duration-500"
                    />
                  </div>
                  <div className="w-full pt-1.5 mt-1 border-t border-gray-100 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-600 truncate">{slide.adSub}</span>
                    <button
                      type="button"
                      onClick={() => onExploreBrand(slide.id)}
                      className="font-bold text-[#C9252C] hover:underline shrink-0 ml-2 cursor-pointer"
                    >
                      Explore →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 mt-2 border-t border-gray-200/75 space-y-1.5 z-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                  {slide.rangesHeading}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="hidden sm:block w-20 h-1.5 bg-gray-200/80 rounded-full overflow-hidden mr-1">
                    <div
                      className={`h-full transition-all duration-300 ${slide.theme.barColor}`}
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))}
                    className="h-6 w-6 rounded-md border border-gray-200 bg-white/90 text-slate-600 hover:text-slate-900 hover:border-gray-300 flex items-center justify-center cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Resume carousel' : 'Pause carousel'}
                    aria-pressed={paused}
                    className="h-6 w-6 rounded-md border border-gray-200 bg-white/90 text-slate-600 hover:text-slate-900 hover:border-gray-300 flex items-center justify-center cursor-pointer"
                  >
                    {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
                    className="h-6 w-6 rounded-md border border-gray-200 bg-white/90 text-slate-600 hover:text-slate-900 hover:border-gray-300 flex items-center justify-center cursor-pointer"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-1 ml-1">
                    {SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setIndex(idx)}
                        className={`h-6 min-w-[26px] px-1.5 rounded-md text-[10px] font-extrabold border transition-all cursor-pointer ${
                          index === idx
                            ? slide.theme.tabActive
                            : 'bg-white/90 text-slate-600 border-gray-200 hover:border-gray-300'
                        }`}
                        aria-label={`Slide ${idx + 1}: ${s.brandName}`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 py-0.5">
                {slide.tags.map((tag, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (tag.categoryId && onSelectCategory) {
                        onSelectCategory(slide.id, tag.categoryId);
                      } else {
                        onExploreBrand(slide.id);
                      }
                    }}
                    className="text-[10.5px] font-bold px-2.5 py-1 rounded-lg bg-white/95 border border-gray-200 text-slate-800 hover:border-[#C9252C] hover:text-[#C9252C] hover:-translate-y-0.5 transition-all shadow-2xs cursor-pointer"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
    </div>
  );
}
