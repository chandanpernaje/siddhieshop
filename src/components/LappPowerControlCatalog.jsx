import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, FileText } from 'lucide-react';
import { lappPowerSections, resolveColorImage } from '../data/lappTechnicalData';
import { formatINR, matchesProductQuery } from '../utils/formatters';
import FilterToolbar from './FilterToolbar';
import SmartImage from './SmartImage';

export default function LappPowerControlCatalog({
  products = [],
  logoImg = '/assets/logos/lapp_clean.png',
  onSelectProduct,
  onAddToCart
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [coreFilter, setCoreFilter] = useState('all');
  const [sizeFilter, setSizeFilter] = useState('all');
  const [activeSlice, setActiveSlice] = useState('all');
  const [pageMap, setPageMap] = useState({});
  const ITEMS_PER_PAGE = 5;

  const matchesFilters = (item) => {
    const queryOk = matchesProductQuery(item, searchQuery);
    const coreBlob = `${item.core || ''} ${item.title || ''}`.toLowerCase();
    const coreNum = coreFilter.replace(' Core', '');
    const coreOk =
      coreFilter === 'all' ||
      new RegExp(`\\b${coreNum}\\s*(g|x|core)\\b`, 'i').test(coreBlob) ||
      coreBlob.includes(`${coreNum}g`) ||
      coreBlob.includes(`${coreNum}x`);
    const sizeBlob = `${item.crossSection || ''} ${item.core || ''} ${item.title || ''}`.toLowerCase();
    const sizeNum = sizeFilter.replace(' Sqmm', '');
    const sizeOk = sizeFilter === 'all' || sizeBlob.includes(sizeNum.toLowerCase());
    return queryOk && coreOk && sizeOk;
  };

  const changePage = (sectionId, delta, totalItems) => {
    const maxPage = Math.max(0, Math.ceil(totalItems / ITEMS_PER_PAGE) - 1);
    setPageMap((prev) => {
      const current = prev[sectionId] || 0;
      const next = Math.max(0, Math.min(maxPage, current + delta));
      return { ...prev, [sectionId]: next };
    });
  };

  const resetAll = () => {
    setSearchQuery('');
    setCoreFilter('all');
    setSizeFilter('all');
    setActiveSlice('all');
    setPageMap({});
  };

  const sameGroup = (a, b) =>
    String(a || '').replace(/\s+/g, '').toLowerCase() === String(b || '').replace(/\s+/g, '').toLowerCase();

  const sections = lappPowerSections.map((sec) => ({
    ...sec,
    items: products.filter((item) => sameGroup(item.productGroup, sec.key) && matchesFilters(item))
  }));

  const visibleSections = activeSlice === 'all' ? sections : sections.filter((s) => s.key === activeSlice);
  const totalShown = visibleSections.reduce((acc, s) => acc + s.items.length, 0);

  const slicerItems = [
    { id: 'all', label: 'All Series', count: products.length },
    ...lappPowerSections.map((sec) => ({
      id: sec.key,
      label: sec.shortLabel,
      count: products.filter((item) => sameGroup(item.productGroup, sec.key)).length
    }))
  ];

  return (
    <div className="space-y-3">
      <FilterToolbar
        badge="Lapp"
        logoImg={logoImg}
        title="ÖLFLEX® Power and Control Cables"
        subtitle="Machinery, Systems, Control & HVAC"
        accentColor="#ff6600"
        slicerItems={slicerItems}
        activeSlice={activeSlice}
        onSelectSlice={setActiveSlice}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        coreFilter={coreFilter}
        setCoreFilter={setCoreFilter}
        coreOptions={['2 Core', '3 Core', '4 Core', '5 Core', '7 Core']}
        sizeFilter={sizeFilter}
        setSizeFilter={setSizeFilter}
        sizeOptions={['0.75 Sqmm', '1.0 Sqmm', '1.5 Sqmm', '2.5 Sqmm', '4.0 Sqmm']}
        totalShown={totalShown}
        totalCount={products.length}
        onReset={resetAll}
      />

      <div className="space-y-4">
        {visibleSections.map((section) => {
          const total = section.items.length;
          const maxPage = Math.max(0, Math.ceil(total / ITEMS_PER_PAGE) - 1);
          const page = Math.min(pageMap[section.id] || 0, maxPage);
          const start = page * ITEMS_PER_PAGE;
          const slice = section.items.slice(start, start + ITEMS_PER_PAGE);

          return (
            <section key={section.id} id={section.id} className="space-y-2 scroll-mt-24">
              <div className="bg-white border border-slate-200 rounded-md px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[13px] font-extrabold text-slate-900 m-0">
                    {section.num} {section.key}
                  </h2>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${section.pillClass}`}>
                    {section.pill}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium hidden md:inline">{section.specs}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10.5px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                    {total > 0 ? `${start + 1}-${Math.min(start + ITEMS_PER_PAGE, total)} of ${total} Items` : '0 Items'}
                  </span>
                  {total > ITEMS_PER_PAGE && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={page === 0}
                        onClick={() => changePage(section.id, -1, total)}
                        className="w-6 h-6 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-[#ff6600] hover:text-white hover:border-[#ff6600] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                        title="Previous 5"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={page >= maxPage}
                        onClick={() => changePage(section.id, 1, total)}
                        className="w-6 h-6 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-[#ff6600] hover:text-white hover:border-[#ff6600] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
                        title="Next 5"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {slice.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
                  {slice.map((item) => {
                    const netGst = item.listPrice * (1 - (item.discount || 0) / 100) * 1.18;
                    const listGst = item.listPrice * 1.18;
                    const cleanName = `${item.productGroup || ''} ${item.title || ''}`
                      .toUpperCase()
                      .replace(/\s+/g, '');
                    const imgUrl =
                      resolveColorImage(item) ||
                      (cleanName.includes('100I')
                        ? '/assets/products/100I.webp'
                        : cleanName.includes('CLASSIC110SY')
                          ? '/assets/products/lapp_classic_110_sy_reference.png'
                          : cleanName.includes('CLASSIC110CY')
                            ? '/assets/products/lapp_classic_110_cy_reference.png'
                            : item.image);

                    return (
                      <div
                        key={item.id}
                        onClick={() => onSelectProduct(item)}
                        className="bg-white border border-slate-200 hover:border-[#ff6600] rounded-lg p-2 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                      >
                        <div>
                          <div className="h-24 w-full flex items-center justify-center bg-white rounded overflow-hidden mb-1.5 border border-slate-100">
                            <SmartImage
                              src={imgUrl}
                              alt={item.title}
                              className="w-full h-full object-contain p-1 transition-transform duration-200 hover:scale-105"
                            />
                          </div>
                          <div className="text-[10.5px] text-slate-500 mb-1">
                            Part No: <strong className="text-[#0284c7] font-mono font-bold">{item.partNo}</strong>
                          </div>
                          <h3
                            className="text-[9.5px] sm:text-[10px] font-bold text-slate-900 hover:text-[#ff6600] leading-tight whitespace-nowrap truncate mb-1.5"
                            title={item.title}
                          >
                            {item.title}
                          </h3>
                        </div>

                        <div>
                          <div className="bg-slate-50 border border-slate-100 rounded p-1.5 mb-1.5">
                            <div className="flex items-center gap-1 mb-0.5">
                              <span className="inline-flex items-center justify-center w-3 h-3 border border-slate-900 text-[8.5px] font-bold text-slate-900 rounded-[2px] leading-none">
                                ₹
                              </span>
                              <span className="text-[13px] font-extrabold text-slate-900">
                                {formatINR(netGst).replace('₹', '')}
                              </span>
                            </div>
                            <div className="text-[9px] text-slate-500 font-medium">Incl. 18% GST / mtr</div>
                            <div className="flex items-center gap-1.5 text-[9px] mt-0.5">
                              <span className="text-slate-400 line-through">{formatINR(listGst)}</span>
                              <span className="text-emerald-600 font-bold">{item.discount}% OFF</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(item);
                            }}
                            className="w-full bg-[#ff6600] hover:bg-[#e65c00] text-white font-bold text-[10px] py-1.5 rounded uppercase tracking-wide flex items-center justify-center gap-1 transition-colors cursor-pointer"
                          >
                            <ShoppingCart className="w-3 h-3" />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-lg p-6 text-center text-xs text-slate-500">
                  No cables in {section.key} match the current filter.
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs mt-4">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#ff6600]" />
          <span>Technical Comparison • Lapp Control Cable Sub-Groups</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11.5px]">
            <thead>
              <tr className="bg-slate-50 border-b-2 border-slate-200 text-left text-slate-600 font-bold">
                <th className="py-2 px-2.5">Product Group</th>
                <th className="py-2 px-2.5">Core Coding Scheme</th>
                <th className="py-2 px-2.5">Internal Protection / Screening</th>
                <th className="py-2 px-2.5">Outer Sheath Type</th>
                <th className="py-2 px-2.5">Standard / Certification</th>
                <th className="py-2 px-2.5">Primary Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr className="hover:bg-slate-50">
                <td className="py-2 px-2.5 font-bold text-slate-900">ÖLFLEX® CLASSIC 110</td>
                <td className="py-2 px-2.5">Black cores with white numbers</td>
                <td className="py-2 px-2.5">None (Standard Flexible)</td>
                <td className="py-2 px-2.5">Special Oil-Resistant PVC (Grey)</td>
                <td className="py-2 px-2.5">VDE Reg. No. 7030, CE</td>
                <td className="py-2 px-2.5">General machine tools &amp; control cabinets</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2 px-2.5 font-bold text-slate-900">ÖLFLEX® CLASSIC 110 SY</td>
                <td className="py-2 px-2.5">Black cores with white numbers</td>
                <td className="py-2 px-2.5 font-bold text-slate-900">Galvanised Steel Wire Braid (SY)</td>
                <td className="py-2 px-2.5">Transparent PVC (Shows Braid)</td>
                <td className="py-2 px-2.5">VDE-based, CE</td>
                <td className="py-2 px-2.5">Heavy mechanical duty &amp; cable trays</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2 px-2.5 font-bold text-slate-900">ÖLFLEX® CLASSIC 110 CY</td>
                <td className="py-2 px-2.5">Black cores with white numbers</td>
                <td className="py-2 px-2.5 font-bold text-slate-900">Tinned Copper Wire Braid (CY)</td>
                <td className="py-2 px-2.5">Special PVC (EMC Compliant)</td>
                <td className="py-2 px-2.5">VDE-based, CE, EMC Directive</td>
                <td className="py-2 px-2.5">
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                    <li>Plant engineering, Industrial machinery, HVAC systems</li>
                    <li>Conveyor and transport systems</li>
                    <li>EMC-sensitive environments (electromagnetic compatibility)</li>
                  </ul>
                </td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2 px-2.5 font-bold text-slate-900">ÖLFLEX® 100 I</td>
                <td className="py-2 px-2.5 font-bold text-slate-900">Colour coded as per IS 694</td>
                <td className="py-2 px-2.5">Unshielded</td>
                <td className="py-2 px-2.5">Flame Retardant PVC (FR)</td>
                <td className="py-2 px-2.5 font-bold text-emerald-700">BIS IS 694:2010 (ISI Marked)</td>
                <td className="py-2 px-2.5">Indian plant engineering &amp; infrastructure</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
