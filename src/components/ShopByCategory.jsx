import React from 'react';
import { Cable, ShieldCheck, ToggleRight, Tag, Plug, ArrowRight } from 'lucide-react';

const CATEGORY_TILES = [
  {
    id: 'cables',
    title: 'Cables',
    subtitle: 'ÖLFLEX® Power, Control & Data',
    icon: Cable,
    brandId: 'lapp',
    categoryId: 'power-and-control-cables',
    accent: 'text-[#FF5900] bg-orange-50 border-orange-200',
    hoverBorder: 'hover:border-[#FF5900]/50'
  },
  {
    id: 'switchgear',
    title: 'Switchgear',
    subtitle: 'MCCB, ACB, VCB & Fuses',
    icon: ShieldCheck,
    brandId: 'eaton',
    categoryId: null,
    accent: 'text-[#0065B3] bg-blue-50 border-blue-200',
    hoverBorder: 'hover:border-[#0065B3]/50'
  },
  {
    id: 'contactors',
    title: 'Contactors',
    subtitle: 'DILM Starters & Relays',
    icon: ToggleRight,
    brandId: 'eaton',
    categoryId: 'contactors',
    accent: 'text-sky-700 bg-sky-50 border-sky-200',
    hoverBorder: 'hover:border-sky-600/50'
  },
  {
    id: 'markers',
    title: 'Markers',
    subtitle: 'Partex Wire & Cable ID',
    icon: Tag,
    brandId: 'partex',
    categoryId: null,
    accent: 'text-[#E31B23] bg-amber-50 border-amber-200',
    hoverBorder: 'hover:border-amber-500/60'
  },
  {
    id: 'plugs',
    title: 'Plugs',
    subtitle: 'Mennekes CEE & AMAXX',
    icon: Plug,
    brandId: 'mennekes',
    categoryId: null,
    accent: 'text-[#D71920] bg-rose-50 border-rose-200',
    hoverBorder: 'hover:border-[#D71920]/50'
  }
];

export default function ShopByCategory({ onSelectBrand, onSelectCategory }) {
  return (
    <div className="w-full px-3 sm:px-6 md:px-8 pt-1.5 pb-1">
      <section className="bg-white rounded-xl border border-gray-200/90 shadow-2xs p-3 sm:p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-black text-slate-950 tracking-tight">Shop by Category</h3>
            <p className="text-[11px] sm:text-xs text-slate-500">
              Jump straight to industrial cables, switchgear, marking &amp; power connectors
            </p>
          </div>
        </div>
        <div className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-2.5 pb-0.5 no-scrollbar sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:overflow-visible sm:pb-0">
          {CATEGORY_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  if (tile.categoryId && onSelectCategory) {
                    onSelectCategory(tile.brandId, tile.categoryId);
                  } else if (onSelectBrand) {
                    onSelectBrand(tile.brandId);
                  }
                }}
                className={`w-[215px] sm:w-auto shrink-0 snap-start bg-[#FAF8F5]/65 hover:bg-white border border-slate-200/90 ${tile.hoverBorder} rounded-xl p-2.5 sm:p-3 text-left flex items-center justify-between gap-2.5 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${tile.accent}`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-[13px] font-extrabold text-slate-900 group-hover:text-[#C9252C] transition-colors truncate">
                      {tile.title}
                    </h4>
                    <p className="text-[10.5px] text-slate-500 truncate mt-0.5">{tile.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#C9252C] group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
