import React from 'react';
import { Filter, X, Search } from 'lucide-react';
import SmartImage from './SmartImage';

export default function FilterToolbar({
  badge,
  logoImg,
  title,
  subtitle,
  slicerLabel = 'Series',
  accentColor = '#ff6600',
  slicerItems = [],
  activeSlice = 'all',
  onSelectSlice,
  searchQuery,
  setSearchQuery,
  coreFilter,
  setCoreFilter,
  coreOptions = [],
  sizeFilter,
  setSizeFilter,
  sizeOptions = [],
  totalShown,
  totalCount,
  onReset
}) {
  const hasActiveFilter =
    activeSlice !== 'all' ||
    searchQuery.trim() !== '' ||
    (coreFilter && coreFilter !== 'all') ||
    (sizeFilter && sizeFilter !== 'all');

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-3.5 shadow-2xs space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          {logoImg ? (
            <div className="bg-white px-2 py-0.5 rounded flex items-center shrink-0">
              <SmartImage
                src={logoImg}
                alt={badge || title}
                className="h-4 sm:h-5 w-auto object-contain block mix-blend-multiply"
              />
            </div>
          ) : badge ? (
            <span
              className="text-white text-[10.5px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wide shrink-0"
              style={{ backgroundColor: accentColor }}
            >
              {badge}
            </span>
          ) : null}
          <h2 className="text-sm sm:text-[15px] font-extrabold text-slate-900 leading-tight">{title}</h2>
          {subtitle && (
            <span className="text-[11px] text-slate-500 font-medium border-l border-slate-300 pl-2 hidden md:inline">
              {subtitle}
            </span>
          )}
        </div>
        <div className="text-[11px] font-semibold text-slate-500 bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded-full">
          Showing <strong className="text-slate-900">{totalShown}</strong> of{' '}
          <strong className="text-slate-900">{totalCount}</strong> products
        </div>
      </div>

      {slicerItems.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-2 pb-1 px-0.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mr-0.5 flex items-center gap-1 shrink-0">
            <Filter className="w-3 h-3" style={{ color: accentColor }} />
            <span>{slicerLabel}:</span>
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {slicerItems.map((item) => {
              const active = activeSlice === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSlice(item.id)}
                  className={`inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-semibold px-2.5 py-1 rounded-md border transition-all cursor-pointer shadow-2xs ${
                    active
                      ? 'text-white font-extrabold shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                  style={active ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                >
                  <span className="text-left leading-tight">{item.label}</span>
                  <span
                    className={`text-[8.5px] font-black min-w-[15px] h-[15px] px-1 rounded-full flex items-center justify-center border border-white shadow-xs shrink-0 ${
                      active ? 'bg-slate-900 text-white' : 'bg-[#ea580c] text-white'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1.5 border-t border-slate-100">
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <span className="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 shrink-0 mr-0.5">
            <Filter className="w-3 h-3" style={{ color: accentColor }} />
            <span>Filters:</span>
          </span>

          {coreOptions.length > 0 && setCoreFilter && (
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg px-2.5 py-1 transition-colors">
              <label className="text-[11px] font-bold text-slate-600">Core:</label>
              <select
                value={coreFilter}
                onChange={(e) => setCoreFilter(e.target.value)}
                className="text-xs font-semibold bg-transparent text-slate-900 focus:outline-hidden cursor-pointer"
              >
                <option value="all">All Cores</option>
                {coreOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          {sizeOptions.length > 0 && setSizeFilter && (
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg px-2.5 py-1 transition-colors">
              <label className="text-[11px] font-bold text-slate-600">Size / Rating:</label>
              <select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="text-xs font-semibold bg-transparent text-slate-900 focus:outline-hidden cursor-pointer"
              >
                <option value="all">All Sizes</option>
                {sizeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="text-[11px] font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
            >
              <X className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="flex-1 min-w-[240px] max-w-full">
          <div
            className="flex items-center bg-slate-50/80 hover:bg-white focus-within:bg-white border-2 rounded-full pl-4 pr-1 py-1 shadow-2xs transition-all w-full"
            style={{ borderColor: searchQuery ? accentColor : '#cbd5e1' }}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Part No, series, or spec..."
              className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 outline-none focus:outline-none focus:ring-0 border-none shadow-none py-0.5"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0 shadow-2xs ml-1.5 cursor-pointer"
              style={{ backgroundColor: accentColor }}
            >
              <Search className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
