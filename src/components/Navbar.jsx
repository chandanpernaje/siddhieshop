import React, { useState, useRef, useEffect } from 'react';
import { Home, Info, ChevronDown, ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage';

const BRAND_ACCENTS = {
  lapp: { bar: 'bg-[#FF5900]', ring: 'ring-[#FF5900]/30', text: 'text-[#FF5900]', hoverBg: 'hover:bg-orange-50/70' },
  eaton: { bar: 'bg-[#0065B3]', ring: 'ring-[#0065B3]/30', text: 'text-[#0065B3]', hoverBg: 'hover:bg-blue-50/70' },
  partex: { bar: 'bg-slate-600', ring: 'ring-slate-400/40', text: 'text-slate-800', hoverBg: 'hover:bg-slate-100/80' },
  mennekes: { bar: 'bg-[#D71920]', ring: 'ring-[#D71920]/30', text: 'text-[#D71920]', hoverBg: 'hover:bg-rose-50/70' },
  allied: { bar: 'bg-[#7E22CE]', ring: 'ring-[#7E22CE]/30', text: 'text-[#7E22CE]', hoverBg: 'hover:bg-purple-50/70' }
};

export default function Navbar({ activeTab, onSelectTab, onSelectCategory, brandCategories = {}, currentAdmin }) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const homeItem = {
    id: 'home',
    label: 'Home',
    icon: <Home className="w-3.5 h-3.5" />,
    title: 'Home'
  };

  const brandItems = [
    {
      id: 'lapp',
      logoImg: '/assets/logos/lapp_clean.png',
      alt: 'LAPP',
      title: 'LAPP'
    },
    {
      id: 'eaton',
      logoImg: '/assets/logos/eaton_clean.png',
      alt: 'EATON',
      title: 'EATON'
    },
    {
      id: 'partex',
      logoImg: '/assets/logos/partex_clean.png',
      alt: 'PARTEX',
      title: 'PARTEX'
    },
    {
      id: 'mennekes',
      logoImg: '/assets/logos/mennekes_clean.png',
      alt: 'MENNEKES',
      title: 'MENNEKES'
    },
    {
      id: 'allied',
      alt: 'ALLIED',
      customLogo: (
        <svg
          viewBox="0 0 165 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-[82px] shrink-0 sm:h-4.5 sm:w-[104px] xl:w-[122px]"
          aria-label="ALLIED SERVICES"
        >
          <path d="M10 2L4 12h5.5L8 22l7.5-11H10l0-9z" fill="#7E22CE" />
          <text
            x="20"
            y="17"
            fill="#7E22CE"
            fontFamily="Roboto, system-ui, sans-serif"
            fontWeight="900"
            fontSize="13.5"
            letterSpacing="0.6"
          >
            ALLIED
          </text>
          <text
            x="76"
            y="17"
            fill="#334155"
            fontFamily="Roboto, system-ui, sans-serif"
            fontWeight="700"
            fontSize="12"
            letterSpacing="0.5"
          >
            SERVICES
          </text>
        </svg>
      ),
      title: 'ALLIED SERVICES & INFRASTRUCTURE'
    }
  ];

  const aboutItem = {
    id: 'about',
    label: 'About Us',
    icon: <Info className="w-3.5 h-3.5" />,
    title: 'About Us'
  };

  const adminItem = currentAdmin
    ? {
        id: 'admin',
        label: 'Admin Portal',
        icon: <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />,
        title: 'Sales & Inventory Admin Portal'
      }
    : null;

  const handleTabClick = (tabId) => {
    setOpenMenuId(null);
    onSelectTab(tabId);
  };

  const handleCategoryPick = (brandId, categoryId) => {
    setOpenMenuId(null);
    if (onSelectCategory) {
      onSelectCategory(brandId, categoryId);
    } else {
      onSelectTab(brandId);
    }
  };

  const renderBrandVisual = (item) =>
    item.customLogo ? (
      item.customLogo
    ) : (
      <SmartImage
        src={item.logoImg}
        alt={item.alt}
        className="h-4 w-auto max-w-[72px] sm:h-5 sm:max-w-[88px] object-contain block mix-blend-multiply"
      />
    );

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="relative w-full bg-white border-b border-slate-200/90 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.06)] z-30 no-print"
    >
      <div className="w-full px-3 sm:px-6 md:px-8 py-1.5">
        {/* Desktop layout: elevated executive dock with refined hover category menus */}
        <div className="hidden lg:flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleTabClick(homeItem.id)}
              aria-label={homeItem.title}
              aria-current={activeTab === 'home' ? 'page' : undefined}
              className={`h-9 px-3.5 rounded-lg text-xs tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-1.5 cursor-pointer select-none focus:outline-hidden border shrink-0 ${
                activeTab === 'home'
                  ? 'bg-[#C9252C] text-white border-[#C9252C] shadow-sm shadow-red-900/15 font-bold'
                  : 'bg-white text-slate-700 hover:text-[#C9252C] hover:bg-red-50/40 border-slate-200/90 hover:border-[#C9252C]/40 font-semibold'
              }`}
              title={homeItem.title}
            >
              {homeItem.icon}
              <span>{homeItem.label}</span>
            </button>

            <span className="h-5 w-px bg-slate-200 mx-0.5 shrink-0" aria-hidden="true" />

            <div className="flex items-center gap-1 bg-slate-50/85 border border-slate-200/80 rounded-xl p-1">
              {brandItems.map((item) => {
                const isActive = activeTab === item.id;
                const isMenuOpen = openMenuId === item.id;
                const categories = Array.isArray(brandCategories?.[item.id]) ? brandCategories[item.id] : [];
                const accent = BRAND_ACCENTS[item.id] || BRAND_ACCENTS.lapp;

                return (
                  <div
                    key={item.id}
                    className="relative group/nav"
                    onMouseEnter={() => categories.length > 0 && setOpenMenuId(item.id)}
                    onMouseLeave={() => setOpenMenuId((prev) => (prev === item.id ? null : prev))}
                  >
                    <button
                      type="button"
                      onClick={() => handleTabClick(item.id)}
                      aria-label={item.title}
                      aria-current={isActive ? 'page' : undefined}
                      aria-haspopup={categories.length > 0 ? 'menu' : undefined}
                      aria-expanded={categories.length > 0 ? isMenuOpen : undefined}
                      className={`relative h-8 px-2.5 xl:px-3 rounded-lg text-xs whitespace-nowrap transition-all duration-150 flex items-center justify-center gap-1 cursor-pointer select-none focus:outline-hidden ${
                        isActive
                          ? `bg-white shadow-sm ring-1 ${accent.ring}`
                          : isMenuOpen
                          ? 'bg-white shadow-xs ring-1 ring-slate-200'
                          : 'bg-transparent hover:bg-white hover:shadow-2xs'
                      }`}
                      title={item.title}
                    >
                      {renderBrandVisual(item)}
                      {categories.length > 0 && (
                        <ChevronDown
                          className={`w-3 h-3 text-slate-400 transition-transform duration-150 shrink-0 ${
                            isMenuOpen ? 'rotate-180 text-slate-700' : 'group-hover/nav:text-slate-600'
                          }`}
                        />
                      )}
                      <span
                        className={`pointer-events-none absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full transition-transform duration-200 origin-center ${
                          accent.bar
                        } ${isActive || isMenuOpen ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'}`}
                      />
                    </button>

                    {isMenuOpen && categories.length > 0 && (
                      <div className="absolute left-0 top-full pt-2 z-50 min-w-[264px]">
                        <div
                          role="menu"
                          aria-label={`${item.alt} product categories`}
                          className="bg-white rounded-xl border border-slate-200 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.22)] overflow-hidden animate-fadeIn"
                        >
                          <div className={`h-1 w-full ${accent.bar}`} />
                          <div className="px-3.5 py-2 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between gap-3">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              {item.alt}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleTabClick(item.id)}
                              className={`text-[11px] font-bold ${accent.text} hover:underline inline-flex items-center gap-0.5 cursor-pointer`}
                            >
                              <span>View all</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="py-1 divide-y divide-slate-100/80">
                            {categories.map((cat) => (
                              <button
                                key={cat.id}
                                type="button"
                                role="menuitem"
                                onClick={() => handleCategoryPick(item.id, cat.id)}
                                className={`w-full text-left px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 ${accent.hoverBg} flex items-center justify-between gap-2 transition-all duration-150 hover:pl-4 cursor-pointer group/item`}
                              >
                                <span className="truncate">{cat.name}</span>
                                <ArrowRight className="w-3 h-3 text-slate-300 group-hover/item:text-slate-700 group-hover/item:translate-x-0.5 transition-all shrink-0" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleTabClick(aboutItem.id)}
              aria-label={aboutItem.title}
              aria-current={activeTab === 'about' ? 'page' : undefined}
              className={`h-9 px-3.5 rounded-lg text-xs tracking-wide whitespace-nowrap transition-all duration-150 flex items-center gap-1.5 cursor-pointer select-none focus:outline-hidden border ${
                activeTab === 'about'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm font-bold'
                  : 'bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-50 border-slate-200/90 hover:border-slate-300 font-semibold'
              }`}
              title={aboutItem.title}
            >
              {aboutItem.icon}
              <span>{aboutItem.label}</span>
            </button>

            {adminItem && (
              <button
                type="button"
                onClick={() => handleTabClick(adminItem.id)}
                aria-label={adminItem.title}
                aria-current={activeTab === 'admin' ? 'page' : undefined}
                className={`h-9 px-3 rounded-lg text-xs whitespace-nowrap transition-all duration-150 flex items-center gap-1.5 cursor-pointer select-none focus:outline-hidden border font-bold ${
                  activeTab === 'admin'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-300 shadow-2xs'
                }`}
                title={adminItem.title}
              >
                {adminItem.icon}
                <span>{adminItem.label}</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile & tablet layout: balanced rows with zero orphan grid slots */}
        <div className="lg:hidden space-y-1.5 py-0.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleTabClick(homeItem.id)}
              aria-label={homeItem.title}
              aria-current={activeTab === 'home' ? 'page' : undefined}
              className={`flex-1 min-h-10 px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer select-none border ${
                activeTab === 'home'
                  ? 'bg-[#C9252C] text-white border-[#C9252C] shadow-xs font-bold'
                  : 'bg-white text-slate-800 hover:bg-slate-50 border-slate-200 font-semibold'
              }`}
              title={homeItem.title}
            >
              {homeItem.icon}
              <span>{homeItem.label}</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabClick(aboutItem.id)}
              aria-label={aboutItem.title}
              aria-current={activeTab === 'about' ? 'page' : undefined}
              className={`flex-1 min-h-10 px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer select-none border ${
                activeTab === 'about'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-bold'
                  : 'bg-white text-slate-800 hover:bg-slate-50 border-slate-200 font-semibold'
              }`}
              title={aboutItem.title}
            >
              {aboutItem.icon}
              <span>{aboutItem.label}</span>
            </button>

            {adminItem && (
              <button
                type="button"
                onClick={() => handleTabClick(adminItem.id)}
                aria-label={adminItem.title}
                aria-current={activeTab === 'admin' ? 'page' : undefined}
                className={`flex-1 min-h-10 px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer select-none border font-bold ${
                  activeTab === 'admin'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-300'
                }`}
                title={adminItem.title}
              >
                {adminItem.icon}
                <span>{adminItem.label}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-5 gap-1.5 bg-slate-50/70 p-1 rounded-xl border border-slate-200/75">
            {brandItems.map((item, idx) => {
              const isActive = activeTab === item.id;
              const accent = BRAND_ACCENTS[item.id] || BRAND_ACCENTS.lapp;
              const spanClass = idx < 3 ? 'col-span-2 sm:col-span-1' : 'col-span-3 sm:col-span-1';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(item.id)}
                  aria-label={item.title}
                  aria-current={isActive ? 'page' : undefined}
                  className={`${spanClass} relative min-h-10 px-2 py-1.5 rounded-lg transition-all duration-150 flex items-center justify-center cursor-pointer select-none border ${
                    isActive
                      ? `bg-white border-slate-300 ring-1 ${accent.ring} shadow-xs`
                      : 'bg-white/85 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                  }`}
                  title={item.title}
                >
                  {renderBrandVisual(item)}
                  {isActive && (
                    <span className={`pointer-events-none absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full ${accent.bar}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
