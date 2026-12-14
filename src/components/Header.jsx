import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Clock,
  Phone,
  X,
  Search,
  ShieldCheck,
  ChevronDown,
  LogOut,
  FileText,
  User,
  Heart,
  ShoppingCart
} from 'lucide-react';
import { companyInfo } from '../data/brandCategories';
import { formatINR, matchesProductQuery } from '../utils/formatters';
import SmartImage from './SmartImage';

export default function Header({
  cartCount,
  cartTotal,
  wishlistCount,
  onOpenCart,
  onOpenAuth,
  onOpenAdmin,
  currentUser,
  currentAdmin,
  onLogout,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onSelectProduct,
  products = []
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const accountMenuRef = useRef(null);
  const prevCartRef = useRef({ count: cartCount, total: cartTotal });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return undefined;
    const onPointerDown = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (prevCartRef.current.count !== cartCount || prevCartRef.current.total !== cartTotal) {
      setCartPulse(true);
      prevCartRef.current = { count: cartCount, total: cartTotal };
      const timer = setTimeout(() => setCartPulse(false), 650);
      return () => clearTimeout(timer);
    }
  }, [cartCount, cartTotal]);

  const searchResults = useMemo(() => {
    const q = (searchQuery || '').trim();
    if (q.length < 2 || !Array.isArray(products) || products.length === 0) return [];
    return products
      .filter((item) => {
        if (selectedCategory && selectedCategory !== 'all' && selectedCategory !== 'home') {
          if ((item.make || '').toLowerCase() !== selectedCategory.toLowerCase()) return false;
        }
        return matchesProductQuery(item, q);
      })
      .slice(0, 7);
  }, [searchQuery, selectedCategory, products]);

  const handlePickResult = (item) => {
    setSearchFocused(false);
    if (onSelectProduct) onSelectProduct(item);
  };

  const renderResultsDropdown = (isMobile = false) =>
    searchFocused &&
    searchQuery.trim().length >= 2 && (
      <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200/95 rounded-xl shadow-2xl z-50 overflow-hidden animate-fadeIn">
        {searchResults.length > 0 ? (
          <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
            {searchResults.map((item) => (
              <button
                key={item.id}
                type="button"
                onMouseDown={() => handlePickResult(item)}
                className={`w-full text-left hover:bg-slate-50 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isMobile ? 'px-3 py-3' : 'px-3.5 py-2.5'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                      {item.make}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 truncate">#{item.partNo}</span>
                  </div>
                  <p className="text-xs font-bold text-slate-900 truncate mt-0.5">{item.title}</p>
                </div>
                <span className="text-xs font-bold text-[#C9252C] shrink-0">
                  {item.priceOnRequest ? 'POR' : formatINR(item.listPrice)}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="px-4 py-3 text-xs text-slate-500">
            No matching products found for &quot;{searchQuery}&quot;.
          </div>
        )}
      </div>
    );

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs transition-all duration-200 no-print">
      <div
        className={`hidden sm:block bg-[#F7F8FA] text-slate-600 border-b border-gray-200/80 text-[11px] px-3 sm:px-6 md:px-8 overflow-hidden transition-all duration-200 ${
          scrolled ? 'max-h-0 py-0 opacity-0 border-b-0' : 'max-h-12 py-1 opacity-100'
        }`}
      >
        <div className="w-full flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-slate-600">
            <Clock className="w-3 h-3 text-slate-500 shrink-0" />
            <span>
              Mon–Fri: {companyInfo.hours.monFri} · Sat: {companyInfo.hours.sat}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              className="text-slate-600 hover:text-[#C9252C] transition-colors font-medium cursor-pointer"
            >
              Track Order
            </button>
            <span className="text-gray-300">|</span>
            <a
              href="mailto:sales@siddhikabel.com"
              className="text-slate-600 hover:text-[#C9252C] transition-colors font-medium"
            >
              Help Center
            </a>
            <span className="text-gray-300">|</span>
            <a
              href={`https://wa.me/91${companyInfo.phones[0]}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-slate-700 hover:text-emerald-700 font-semibold transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-600" />
              <span>+91 {companyInfo.phones[0]}</span>
            </a>
          </div>
        </div>
      </div>

      <div className={`w-full px-3 sm:px-6 md:px-8 transition-all duration-200 ${scrolled ? 'py-1.5' : 'py-2.5'}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSelectedCategory('home')}
              className="flex items-center focus:outline-hidden cursor-pointer"
              title="Siddhi Kabel Corporation Pvt Ltd - Home"
            >
              <SmartImage
                src="/assets/siddhi_logo.png"
                alt="Siddhi Kabel Corporation Private Limited"
                className={`w-auto object-contain block transition-all duration-200 ${
                  scrolled ? 'h-8 sm:h-9' : 'h-8 sm:h-11'
                }`}
              />
            </button>
          </div>

          <div className="hidden md:flex flex-1 max-w-2xl mx-4 relative">
            <div className="w-full h-11 flex items-center border border-gray-300 bg-[#F3F4F6]/80 hover:bg-white hover:border-gray-400 focus-within:bg-white focus-within:border-[#C9252C] focus-within:ring-2 focus-within:ring-[#C9252C]/15 rounded-lg overflow-hidden shadow-2xs transition-all duration-150">
              <input
                ref={desktopInputRef}
                type="text"
                placeholder="Search cables, part no (e.g. 4G2.5, 38007076), switchgear..."
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchResults.length === 1) {
                    e.preventDefault();
                    handlePickResult(searchResults[0]);
                  } else if (e.key === 'Escape') {
                    setSearchFocused(false);
                  }
                }}
                aria-label="Search products"
                className="w-full px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <div className="h-5 w-px bg-gray-200 shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-full text-xs text-slate-700 bg-white/90 hover:bg-gray-100/80 px-3 focus:outline-hidden cursor-pointer font-semibold transition-colors shrink-0"
              >
                <option value="all">All Categories</option>
                <option value="lapp">Lapp Cables</option>
                <option value="eaton">Eaton Switchgears</option>
                <option value="partex">Partex Marking</option>
                <option value="mennekes">Mennekes Plugs</option>
                <option value="allied">Allied Products</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  setSearchFocused(true);
                  desktopInputRef.current?.focus();
                }}
                className="h-full bg-[#C9252C] hover:bg-[#A31B21] text-white px-4 lg:px-5 transition-colors flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
            {renderResultsDropdown(false)}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <div ref={accountMenuRef} className="relative">
              {currentAdmin ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 text-left p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-xs shadow-2xs">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div className="hidden lg:flex flex-col">
                      <span className="text-xs font-bold text-slate-900 leading-tight max-w-[130px] truncate">
                        {currentAdmin.name}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 leading-none">Staff Account</span>
                    </div>
                    <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-gray-500" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200/90 py-1.5 z-50 animate-fadeIn">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs font-bold text-slate-900">{currentAdmin.name}</p>
                        <p className="text-[11px] text-slate-500">{currentAdmin.email}</p>
                        <span className="inline-block mt-1 px-1.5 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-semibold rounded uppercase">
                          {currentAdmin.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          if (onOpenAdmin) onOpenAdmin();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-gray-50 flex items-center gap-2 font-semibold cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C9252C]" />
                        Open Admin Portal
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : currentUser ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 text-left p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-full bg-red-100 text-[#C9252C] font-bold flex items-center justify-center text-xs">
                      {currentUser.companyName ? currentUser.companyName.charAt(0) : 'C'}
                    </div>
                    <div className="hidden lg:flex flex-col">
                      <span className="text-xs font-bold text-slate-900 leading-tight max-w-[130px] truncate">
                        {currentUser.companyName}
                      </span>
                      <span className="text-[10px] font-bold text-[#C9252C] leading-none">{currentUser.id}</span>
                    </div>
                    <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-gray-500" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200/90 py-1.5 z-50 animate-fadeIn">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs font-bold text-slate-800">{currentUser.companyName}</p>
                        <p className="text-[11px] text-gray-500">{currentUser.email}</p>
                        <span className="inline-block mt-1 px-1.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-semibold rounded">
                          ID: {currentUser.id}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          onOpenCart();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#C9252C]" />
                        My Industrial Quotations
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenAuth('customer')}
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-slate-600 group-hover:border-[#C9252C] group-hover:text-[#C9252C]">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="hidden lg:flex flex-col text-left">
                    <span className="text-[10px] text-gray-500 leading-tight">Login / Signup</span>
                    <span className="text-xs font-bold text-slate-900 leading-tight">My Account</span>
                  </div>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="hidden sm:flex relative items-center justify-center w-9 h-9 rounded-xl border border-gray-200 text-slate-700 hover:text-[#C9252C] hover:border-[#C9252C]/40 hover:bg-red-50/40 transition-colors cursor-pointer"
              title="Saved Items"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C9252C] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className={`flex h-11 w-11 sm:w-auto items-center justify-center sm:justify-start border text-slate-900 px-0 sm:px-3.5 py-1.5 rounded-xl transition-all duration-300 shadow-2xs hover:shadow-xs group cursor-pointer ${
                cartPulse
                  ? 'scale-105 bg-red-50 border-[#C9252C] ring-4 ring-[#C9252C]/15'
                  : 'bg-[#FAF3EB] hover:bg-[#F3E7D8] border-[#E8DAC8]'
              }`}
              title="View Quotation Cart"
            >
              <div className="relative flex items-center justify-center w-8 h-8 sm:mr-2 shrink-0">
                <ShoppingCart
                  className={`w-5 h-5 text-[#C9252C] transition-transform duration-300 ${
                    cartPulse ? 'scale-110' : ''
                  }`}
                />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -left-1 bg-[#C9252C] text-white text-[10px] font-bold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center ring-2 ring-[#FAF3EB] shadow-2xs">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col text-left justify-center">
                <span className="text-[10px] font-bold text-[#8C4A1A] uppercase tracking-wider leading-none">
                  QUOTATION
                </span>
                <span className="text-xs font-bold text-slate-900 leading-tight mt-1">{formatINR(cartTotal)}</span>
              </div>
            </button>
          </div>
        </div>

        <div className="md:hidden mt-2 relative">
          <div className="flex items-center border border-gray-300 focus-within:border-[#C9252C] rounded-lg overflow-hidden bg-white">
            <input
              ref={mobileInputRef}
              type="text"
              placeholder="Search products or part no."
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults.length === 1) {
                  e.preventDefault();
                  handlePickResult(searchResults[0]);
                }
              }}
              aria-label="Search products"
              className="w-full h-11 px-3 text-sm focus:outline-hidden"
            />
            <button
              type="button"
              onClick={() => {
                setSearchFocused(true);
                mobileInputRef.current?.focus();
              }}
              aria-label="Show product search results"
              className="h-11 w-11 shrink-0 bg-[#C9252C] hover:bg-[#A31B21] text-white flex items-center justify-center"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
          {renderResultsDropdown(true)}
        </div>
      </div>
    </header>
  );
}
