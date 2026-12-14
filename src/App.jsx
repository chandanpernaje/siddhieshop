import React, { useState, useEffect, useRef } from 'react';
import { companyInfo as defaultCompanyInfo, initialBrandCategories } from './data/brandCategories';
import { defaultCustomers, defaultAdmins, defaultQuotation } from './data/defaults';
import { masterCatalog, isExcludedProduct } from './data/catalog';
import {
  supabase,
  isSupabaseConfigured,
  extractImageMeta,
  mapSupabaseRow,
  fetchAllSupabaseProducts
} from './services/supabaseClient';
import Header from './components/Header';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import TrustStrip from './components/TrustStrip';
import ShopByCategory from './components/ShopByCategory';
import BrandShowcases from './components/BrandShowcases';
import BrandCatalogPage from './components/BrandCatalogPage';
import ProductDetailPage from './components/ProductDetailPage';
import QuotationCartPage from './components/QuotationCartPage';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import AdminPortal from './components/AdminPortal';
import SuperAdminPortal from './components/SuperAdminPortal';
import AIChatWidget from './components/AIChatWidget';

const BRAND_DISPLAY_NAMES = {
  lapp: 'Lapp',
  eaton: 'Eaton',
  partex: 'Partex',
  mennekes: 'Mennekes',
  allied: 'Allied Products'
};

const resolveBrandKeyFromName = (makeName = '') => {
  const lower = makeName.toLowerCase();
  if (lower.includes('lapp')) return 'lapp';
  if (lower.includes('eaton')) return 'eaton';
  if (lower.includes('partex')) return 'partex';
  if (lower.includes('mennekes')) return 'mennekes';
  if (lower.includes('allied')) return 'allied';
  return null;
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeBrandCategory, setActiveBrandCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuotationCartOpen, setIsQuotationCartOpen] = useState(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [isSuperAdminPortalOpen, setIsSuperAdminPortalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInitialView, setAuthInitialView] = useState('register');

  const [customers, setCustomers] = useState(() => {
    const raw = localStorage.getItem('skc_customers');
    return raw ? JSON.parse(raw) : defaultCustomers;
  });

  const [admins, setAdmins] = useState(() => {
    const raw = localStorage.getItem('skc_admins');
    return raw ? JSON.parse(raw) : defaultAdmins;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    if (localStorage.getItem('skc_current_admin')) return null;
    const raw = localStorage.getItem('skc_current_user');
    return raw ? JSON.parse(raw) : defaultCustomers[0];
  });

  const [currentAdmin, setCurrentAdmin] = useState(() => {
    const raw = localStorage.getItem('skc_current_admin');
    return raw ? JSON.parse(raw) : null;
  });

  const [products, setProducts] = useState(() => {
    const raw = localStorage.getItem('skc_products');
    if (raw) {
      try {
        const parsed = JSON.parse(raw).filter((p) => !isExcludedProduct(p));
        if (!parsed.some((p) => p.image && p.image.includes('unsplash')) && parsed.length >= 6000) {
          return parsed;
        }
      } catch {
        // fallback to bundled catalog
      }
    }
    return masterCatalog;
  });

  const [brandCategories, setBrandCategories] = useState(() => {
    const raw = localStorage.getItem('skc_brand_categories');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.lapp) {
          parsed.lapp = parsed.lapp.map((c) => {
            if (c.id === 'data-communication-systems') return { ...c, name: 'Data & Communication' };
            if (c.id === 'domestic-housing-wire') {
              return { ...c, description: 'ISI-marked, PVC-insulated with up to 1100V voltage with Flame Retardant Low Smoke.' };
            }
            if (c.id === 'power-and-control-cables') return { ...c, productsCount: 24 };
            return c;
          });
        }
        return parsed;
      } catch {
        // fallback
      }
    }
    return initialBrandCategories;
  });

  const [companyInfo, setCompanyInfo] = useState(() => {
    const raw = localStorage.getItem('skc_company_info');
    return raw ? JSON.parse(raw) : defaultCompanyInfo;
  });

  const [quotationData, setQuotationData] = useState(() => {
    const raw = localStorage.getItem('skc_quotation');
    return raw ? JSON.parse(raw) : defaultQuotation;
  });

  const [quotations, setQuotations] = useState(() => {
    const raw = localStorage.getItem('skc_quotations');
    return raw ? JSON.parse(raw) : [defaultQuotation];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [wishlistCount] = useState(2);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#admin') {
        if (currentAdmin) {
          setIsAdminPortalOpen(true);
          setIsSuperAdminPortalOpen(false);
        } else {
          setAuthInitialView('admin_login');
          setIsAuthModalOpen(true);
        }
      } else if (hash === '#superadmin') {
        if (!currentAdmin || currentAdmin.role !== 'super_admin') {
          setAuthInitialView('super_admin_login');
          setIsAuthModalOpen(true);
        } else {
          setIsSuperAdminPortalOpen(true);
          setIsAdminPortalOpen(false);
        }
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);

    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setAuthInitialView('admin_login');
        setIsAuthModalOpen(true);
      } else if (e.ctrlKey && e.shiftKey && (e.key === 'S' || e.key === 's')) {
        e.preventDefault();
        setAuthInitialView('super_admin_login');
        setIsAuthModalOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentAdmin]);

  useEffect(() => {
    localStorage.setItem('skc_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('skc_admins', JSON.stringify(admins));
  }, [admins]);

  useEffect(() => {
    if (currentUser) localStorage.setItem('skc_current_user', JSON.stringify(currentUser));
    else localStorage.removeItem('skc_current_user');
  }, [currentUser]);

  useEffect(() => {
    if (currentAdmin) localStorage.setItem('skc_current_admin', JSON.stringify(currentAdmin));
    else localStorage.removeItem('skc_current_admin');
  }, [currentAdmin]);

  useEffect(() => {
    if (!(isSupabaseConfigured || products.length > 500)) {
      try {
        localStorage.setItem('skc_products', JSON.stringify(products));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [products]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;
    let cancelled = false;

    (async () => {
      try {
        const fetched = await fetchAllSupabaseProducts();
        if (!cancelled && fetched.length > 0) {
          setProducts(fetched.filter((p) => !isExcludedProduct(p)));
        }
        const { data: catRows, error } = await supabase
          .from('make_group')
          .select('*')
          .order('display_order', { ascending: true });
        if (!cancelled && !error && Array.isArray(catRows) && catRows.length > 0) {
          setBrandCategories((prev) => {
            const next = { ...prev };
            catRows.forEach((row) => {
              const brandKey = resolveBrandKeyFromName(row.make_name || '');
              if (!brandKey || !Array.isArray(next[brandKey])) return;
              const { image } = extractImageMeta(row);
              next[brandKey] = next[brandKey].map((cat) =>
                cat.id === row.slug || cat.name?.toLowerCase() === row.group_name?.toLowerCase()
                  ? { ...cat, description: row.description || cat.description, image: image || cat.image }
                  : cat
              );
            });
            return next;
          });
        }
      } catch (err) {
        console.warn('Supabase catalog load failed, using local fallback:', err?.message || err);
      }
    })();

    const channel = supabase
      .channel('skc-live-catalog')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, (payload) => {
        if (payload.eventType === 'INSERT' && payload.new) {
          const mapped = mapSupabaseRow(payload.new);
          if (isExcludedProduct(mapped)) return;
          setProducts((prev) =>
            prev.some((p) => p.partNo === mapped.partNo)
              ? prev.map((p) => (p.partNo === mapped.partNo ? mapped : p))
              : [mapped, ...prev]
          );
        } else if (payload.eventType === 'UPDATE' && payload.new) {
          const mapped = mapSupabaseRow(payload.new);
          if (isExcludedProduct(mapped)) {
            setProducts((prev) => prev.filter((p) => p.partNo !== mapped.partNo && p.slNo !== mapped.slNo));
            return;
          }
          setProducts((prev) => prev.map((p) => (p.partNo === mapped.partNo || p.slNo === mapped.slNo ? mapped : p)));
        } else if (payload.eventType === 'DELETE' && payload.old) {
          const oldPart = payload.old.part_no;
          const oldSl = payload.old.sl_no;
          setProducts((prev) => prev.filter((p) => p.partNo !== oldPart && p.slNo !== oldSl));
        }
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'make_group' }, (payload) => {
        const row = payload.new;
        if (!row) return;
        const brandKey = resolveBrandKeyFromName(row.make_name || '');
        if (!brandKey) return;
        const { image } = extractImageMeta(row);
        setBrandCategories((prev) =>
          Array.isArray(prev[brandKey])
            ? {
                ...prev,
                [brandKey]: prev[brandKey].map((cat) =>
                  cat.id === row.slug || cat.name?.toLowerCase() === row.group_name?.toLowerCase()
                    ? { ...cat, description: row.description || cat.description, image: image || cat.image }
                    : cat
                )
              }
            : prev
        );
      })
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('skc_quotation', JSON.stringify(quotationData));
  }, [quotationData]);

  useEffect(() => {
    localStorage.setItem('skc_quotations', JSON.stringify(quotations));
  }, [quotations]);

  useEffect(() => {
    localStorage.setItem('skc_brand_categories', JSON.stringify(brandCategories));
  }, [brandCategories]);

  useEffect(() => {
    localStorage.setItem('skc_company_info', JSON.stringify(companyInfo));
  }, [companyInfo]);

  const handleRegisterCustomer = (newCust) => {
    setCustomers((prev) => [...prev, newCust]);
    setCurrentUser(newCust);
  };

  const handleLoginCustomer = (cust) => {
    setCurrentUser(cust);
    setCurrentAdmin(null);
  };

  const handleLoginAdmin = (adm) => {
    setCurrentAdmin(adm);
    setCurrentUser(null);
    if (adm.role === 'super_admin') {
      setIsSuperAdminPortalOpen(true);
      setIsAdminPortalOpen(false);
    } else {
      setIsAdminPortalOpen(true);
      setIsSuperAdminPortalOpen(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentAdmin(null);
    setIsAdminPortalOpen(false);
    setIsSuperAdminPortalOpen(false);
    window.location.hash = '';
  };

  const handleSetPassword = (custId) => {
    setCustomers((prev) => prev.map((c) => (c.id === custId ? { ...c, hasPassword: true } : c)));
  };

  const handleAddAdmin = (adm) => {
    setAdmins((prev) => [...prev, adm]);
  };

  const handleAddProduct = async (prod) => {
    setProducts((prev) => [prod, ...prev]);
    if (isSupabaseConfigured && supabase) {
      await supabase.from('products').upsert(
        {
          make: prod.make,
          make_group: prod.makeGroup,
          product_group: prod.productGroup || prod.makeGroup,
          part_no: prod.partNo,
          description: prod.title,
          core: prod.core || null,
          protective: prod.protective || null,
          cross_section: prod.crossSection || null,
          colour: prod.colour || null,
          list_price: Number(prod.listPrice || 0),
          price_on_request: Boolean(prod.priceOnRequest),
          uom: prod.uom || 'M',
          discount: Number(prod.discount || 0),
          product_image: prod.image || '/assets/products/lapp_1.png',
          images: prod.image || '/assets/products/lapp_1.png',
          moq: Number(prod.moq || 100),
          stock_status: prod.stockStatus || 'Ex-Stock'
        },
        { onConflict: 'part_no' }
      );
    }
  };

  const handleUpdateProduct = async (prodId, changes) => {
    const existing = products.find((p) => p.id === prodId);
    setProducts((prev) => prev.map((p) => (p.id === prodId ? { ...p, ...changes } : p)));
    if (isSupabaseConfigured && supabase && existing?.partNo) {
      const dbPatch = {};
      if (changes.title !== undefined) dbPatch.description = changes.title;
      if (changes.listPrice !== undefined) dbPatch.list_price = Number(changes.listPrice || 0);
      if (changes.discount !== undefined) dbPatch.discount = Number(changes.discount || 0);
      if (changes.stockStatus !== undefined) dbPatch.stock_status = changes.stockStatus;
      if (changes.image !== undefined) {
        dbPatch.product_image = changes.image;
        dbPatch.images = changes.image;
      }
      if (Object.keys(dbPatch).length > 0) {
        await supabase.from('products').update(dbPatch).eq('part_no', existing.partNo);
      }
    }
  };

  const handleBulkUpdateProducts = async (entries) => {
    const succeeded = [];
    const failures = [];
    let cursor = 0;
    const workers = Math.min(4, entries.length);

    const runWorker = async () => {
      while (cursor < entries.length) {
        const idx = cursor++;
        const { id, changes } = entries[idx];
        const target = products.find((p) => p.id === id);
        try {
          if (!target) throw new Error('Product is no longer in the catalogue.');
          if (isSupabaseConfigured && supabase) {
            if (!target.partNo) throw new Error('Product is missing its Part No.');
            const dbPatch = {};
            if (changes.title !== undefined) dbPatch.description = changes.title;
            if (changes.listPrice !== undefined) dbPatch.list_price = Number(changes.listPrice);
            if (changes.discount !== undefined) dbPatch.discount = Number(changes.discount);
            if (changes.priceOnRequest !== undefined) dbPatch.price_on_request = Boolean(changes.priceOnRequest);
            if (changes.stockStatus !== undefined) dbPatch.stock_status = changes.stockStatus;
            if (changes.image !== undefined) {
              dbPatch.product_image = changes.image;
              dbPatch.images = changes.image;
            }
            if (Object.keys(dbPatch).length > 0) {
              const { data, error } = await supabase.from('products').update(dbPatch).eq('part_no', target.partNo).select('part_no');
              if (error) throw error;
              if (!data || data.length === 0) throw new Error('No matching database product was updated.');
            }
          }
          succeeded.push({ id, changes });
        } catch (err) {
          failures.push({ id, partNo: target?.partNo || id, message: err.message || 'Update failed.' });
        }
      }
    };

    await Promise.all(Array.from({ length: workers }, runWorker));

    if (succeeded.length > 0) {
      const patchMap = new Map(succeeded.map(({ id, changes }) => [id, changes]));
      setProducts((prev) => prev.map((p) => (patchMap.has(p.id) ? { ...p, ...patchMap.get(p.id) } : p)));
    }

    return {
      updated: succeeded.length,
      failures,
      persisted: Boolean(isSupabaseConfigured && supabase)
    };
  };

  const handleDeleteProduct = async (prodId) => {
    const existing = products.find((p) => p.id === prodId);
    setProducts((prev) => prev.filter((p) => p.id !== prodId));
    if (isSupabaseConfigured && supabase && existing?.partNo) {
      await supabase.from('products').delete().eq('part_no', existing.partNo);
    }
  };

  const handleAddCategory = async (brandKey, newCat) => {
    setBrandCategories((prev) => ({ ...prev, [brandKey]: [...(prev[brandKey] || []), newCat] }));
    if (isSupabaseConfigured && supabase) {
      const makeName = BRAND_DISPLAY_NAMES[brandKey] || brandKey;
      const { data: makeRow } = await supabase
        .from('make')
        .select('id, company_name')
        .ilike('company_name', makeName)
        .maybeSingle();
      if (makeRow) {
        await supabase.from('make_group').upsert(
          {
            make_id: makeRow.id,
            make_name: makeRow.company_name,
            group_name: newCat.name,
            slug: newCat.id,
            description: newCat.description || '',
            image_url: newCat.image || '/assets/products/lapp_1.png',
            images: newCat.image || '/assets/products/lapp_1.png'
          },
          { onConflict: 'make_id,slug' }
        );
      }
    }
  };

  const handleUpdateCategory = async (brandKey, catId, changes) => {
    setBrandCategories((prev) => ({
      ...prev,
      [brandKey]: (prev[brandKey] || []).map((c) => (c.id === catId ? { ...c, ...changes } : c))
    }));
    if (isSupabaseConfigured && supabase) {
      const makeName = BRAND_DISPLAY_NAMES[brandKey] || brandKey;
      const dbPatch = {};
      if (changes.name !== undefined) dbPatch.group_name = changes.name;
      if (changes.description !== undefined) dbPatch.description = changes.description;
      if (changes.image !== undefined) {
        dbPatch.image_url = changes.image;
        dbPatch.images = changes.image;
      }
      if (Object.keys(dbPatch).length > 0) {
        await supabase.from('make_group').update(dbPatch).eq('slug', catId).ilike('make_name', makeName);
      }
    }
  };

  const handleDeleteCategory = async (brandKey, catId) => {
    setBrandCategories((prev) => ({
      ...prev,
      [brandKey]: (prev[brandKey] || []).filter((c) => c.id !== catId)
    }));
    if (isSupabaseConfigured && supabase) {
      const makeName = BRAND_DISPLAY_NAMES[brandKey] || brandKey;
      await supabase.from('make_group').delete().eq('slug', catId).ilike('make_name', makeName);
    }
  };

  const handleAddCustomer = (cust) => setCustomers((prev) => [...prev, cust]);
  const handleUpdateCustomer = (custId, changes) =>
    setCustomers((prev) => prev.map((c) => (c.id === custId ? { ...c, ...changes } : c)));
  const handleDeleteCustomer = (custId) => setCustomers((prev) => prev.filter((c) => c.id !== custId));

  const handleAddQuotation = (q) => setQuotations((prev) => [q, ...prev]);
  const handleUpdateQuotationStatus = (qNo, status) => {
    setQuotationData((prev) => (prev.quotationNo === qNo ? { ...prev, status } : prev));
    setQuotations((prev) => prev.map((q) => (q.quotationNo === qNo ? { ...q, status } : q)));
  };
  const handleDeleteQuotation = (qNo) => setQuotations((prev) => prev.filter((q) => q.quotationNo !== qNo));
  const handleUpdateQuotation = (updatedQuote) => {
    setQuotationData(updatedQuote);
    setQuotations((prev) =>
      prev.some((q) => q.quotationNo === updatedQuote.quotationNo)
        ? prev.map((q) => (q.quotationNo === updatedQuote.quotationNo ? updatedQuote : q))
        : [updatedQuote, ...prev]
    );
  };
  const handleUpdateCompanyInfo = (changes) => setCompanyInfo((prev) => ({ ...prev, ...changes }));

  const handleAddToCart = (item) => {
    if (!currentUser && !currentAdmin) {
      setAuthInitialView('register');
      setIsAuthModalOpen(true);
      return;
    }
    const qty = item.quantity || item.moq || 100;
    const discountPct = item.discount ?? 46;
    const price = item.listPrice;
    const existingIdx = quotationData.items.findIndex((x) => x.partNo === item.partNo);
    const nextItems = [...quotationData.items];
    if (existingIdx >= 0) {
      nextItems[existingIdx] = { ...nextItems[existingIdx], req: nextItems[existingIdx].req + qty };
    } else {
      nextItems.push({
        slNo: quotationData.items.length + 1,
        partNo: item.partNo,
        image: item.image,
        description: item.title,
        moq: item.moq || 100,
        req: qty,
        price,
        discountPct,
        stockStatus: item.stockStatus || 'Ex-Stock',
        isAir: false,
        airPerUnit: 0,
        airFreightAmt: 0,
        airLeadTime: 'By air 3-4 week'
      });
    }
    setQuotationData({ ...quotationData, items: nextItems });
    alert(`Added Part No ${item.partNo} (${item.title}) to Quotation!`);
  };

  const handleBuyNow = (item) => {
    handleAddToCart(item);
    if (currentUser || currentAdmin) {
      setIsQuotationCartOpen(true);
    }
  };

  const handleSelectTab = (tabId) => {
    if (tabId === 'admin') {
      setIsAdminPortalOpen(true);
      setIsSuperAdminPortalOpen(false);
      setIsQuotationCartOpen(false);
      setSelectedProduct(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveTab(tabId);
    setActiveBrandCategory(null);
    setSelectedProduct(null);
    setIsQuotationCartOpen(false);
    setIsAdminPortalOpen(false);
    setIsSuperAdminPortalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (prod) => {
    setSelectedProduct(prod);
    setIsQuotationCartOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isPoppingRef = useRef(false);
  const didMountRef = useRef(false);
  const productsRef = useRef(products);
  productsRef.current = products;

  useEffect(() => {
    const onPopState = (e) => {
      const state = e.state || {
        activeTab: 'home',
        activeBrandCategory: null,
        selectedProductId: null,
        isQuotationCartOpen: false
      };
      isPoppingRef.current = true;
      setIsQuotationCartOpen(Boolean(state.isQuotationCartOpen));
      setSelectedProduct((state.selectedProductId && productsRef.current.find((p) => p.id === state.selectedProductId)) || null);
      setActiveBrandCategory(state.activeBrandCategory || null);
      setActiveTab(state.activeTab || 'home');
      setIsAdminPortalOpen(false);
      setIsSuperAdminPortalOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const navState = {
      activeTab,
      activeBrandCategory,
      selectedProductId: selectedProduct?.id || null,
      isQuotationCartOpen
    };
    if (!didMountRef.current) {
      didMountRef.current = true;
      window.history.replaceState(navState, '');
      return;
    }
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }
    const curr = window.history.state;
    if (
      curr &&
      curr.activeTab === navState.activeTab &&
      curr.activeBrandCategory === navState.activeBrandCategory &&
      curr.selectedProductId === navState.selectedProductId &&
      curr.isQuotationCartOpen === navState.isQuotationCartOpen
    ) {
      return;
    }
    window.history.pushState(navState, '');
  }, [activeTab, activeBrandCategory, selectedProduct, isQuotationCartOpen]);

  const cartCount = quotationData.items.length;
  const cartTotal =
    quotationData.items.reduce((acc, item) => acc + item.price * (1 - item.discountPct / 100) * item.req, 0) * 1.18;

  let mainView;
  if (isSuperAdminPortalOpen && currentAdmin && currentAdmin.role === 'super_admin') {
    mainView = (
      <SuperAdminPortal
        superAdminUser={currentAdmin}
        admins={admins}
        onAddAdmin={handleAddAdmin}
        customers={customers}
        products={products}
        quotations={quotations}
        onClose={() => {
          setIsSuperAdminPortalOpen(false);
          window.location.hash = '';
        }}
        onLogout={handleLogout}
      />
    );
  } else if (isAdminPortalOpen) {
    mainView = (
      <AdminPortal
        adminUser={currentAdmin}
        onLoginAdmin={handleLoginAdmin}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onBulkUpdateProducts={handleBulkUpdateProducts}
        onDeleteProduct={handleDeleteProduct}
        categories={brandCategories}
        onAddCategory={handleAddCategory}
        onUpdateCategory={handleUpdateCategory}
        onDeleteCategory={handleDeleteCategory}
        customers={customers}
        onAddCustomer={handleAddCustomer}
        onUpdateCustomer={handleUpdateCustomer}
        onDeleteCustomer={handleDeleteCustomer}
        quotations={quotations}
        onAddQuotation={handleAddQuotation}
        onUpdateQuotationStatus={handleUpdateQuotationStatus}
        onDeleteQuotation={handleDeleteQuotation}
        companyInfo={companyInfo}
        onUpdateCompanyInfo={handleUpdateCompanyInfo}
        onClose={() => {
          setIsAdminPortalOpen(false);
          window.location.hash = '';
        }}
        onLogout={handleLogout}
      />
    );
  } else if (isQuotationCartOpen) {
    mainView = (
      <QuotationCartPage
        quotationData={quotationData}
        onUpdateQuotation={handleUpdateQuotation}
        onBackToShopping={() => setIsQuotationCartOpen(false)}
        currentUser={currentUser}
        onOpenAuth={(v) => {
          setAuthInitialView(v);
          setIsAuthModalOpen(true);
        }}
      />
    );
  } else if (selectedProduct) {
    mainView = (
      <ProductDetailPage
        product={selectedProduct}
        products={products}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onBackToCatalog={() => setSelectedProduct(null)}
      />
    );
  } else if (['lapp', 'eaton', 'partex', 'mennekes', 'allied'].includes(activeTab)) {
    mainView = (
      <BrandCatalogPage
        brandId={activeTab}
        activeCategory={activeBrandCategory}
        onSelectCategory={setActiveBrandCategory}
        onAddToCart={handleAddToCart}
        onSelectProduct={handleSelectProduct}
        products={products}
        brandCategories={brandCategories}
      />
    );
  } else if (activeTab === 'about') {
    mainView = <AboutPage />;
  } else {
    mainView = (
      <div className="space-y-0.5 sm:space-y-1 bg-[#F4F5F8]">
        <HeroCarousel
          onExploreBrand={(b) => handleSelectTab(b)}
          onSelectCategory={(b, catId) => {
            handleSelectTab(b);
            setActiveBrandCategory(catId);
          }}
          onOpenQuote={() => setIsQuotationCartOpen(true)}
        />
        <TrustStrip />
        <ShopByCategory
          onSelectBrand={(b) => handleSelectTab(b)}
          onSelectCategory={(b, catId) => {
            handleSelectTab(b);
            setActiveBrandCategory(catId);
          }}
        />
        <BrandShowcases
          onSelectBrand={(b) => handleSelectTab(b)}
          onSelectCategory={(b, catId) => {
            handleSelectTab(b);
            setActiveBrandCategory(catId);
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlistCount}
        onOpenCart={() => setIsQuotationCartOpen(true)}
        onOpenAuth={(v) => {
          setAuthInitialView(v || 'register');
          setIsAuthModalOpen(true);
        }}
        onOpenAdmin={() => {
          if (currentAdmin) {
            setIsAdminPortalOpen(true);
            setIsSuperAdminPortalOpen(false);
          } else {
            setAuthInitialView('admin_login');
            setIsAuthModalOpen(true);
          }
        }}
        currentUser={currentUser}
        currentAdmin={currentAdmin}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={(cat) => {
          setSelectedCategory(cat);
          if (['lapp', 'eaton', 'partex', 'mennekes', 'allied'].includes(cat)) handleSelectTab(cat);
          else if (cat === 'home') handleSelectTab('home');
        }}
        onSelectProduct={handleSelectProduct}
        products={products}
      />
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onSelectCategory={(b, catId) => {
          handleSelectTab(b);
          setActiveBrandCategory(catId);
        }}
        brandCategories={brandCategories}
        currentAdmin={currentAdmin}
      />
      <div className="flex-1">{mainView}</div>
      <Footer onSelectBrand={handleSelectTab} companyInfo={companyInfo} />
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialView={authInitialView}
        customers={customers}
        onRegisterCustomer={handleRegisterCustomer}
        onLoginCustomer={handleLoginCustomer}
        onLoginAdmin={handleLoginAdmin}
        onSetPassword={handleSetPassword}
      />
      <AIChatWidget products={products} onSelectProduct={handleSelectProduct} onAddToCart={handleAddToCart} />
    </div>
  );
}
