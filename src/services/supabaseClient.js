import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseKey) : null;

export function extractImageMeta(row) {
  const raw = row?.images || row?.product_image || row?.image_url || row?.logo_url || '';
  if (Array.isArray(raw)) {
    const urls = raw.map((x) => String(x).trim()).filter(Boolean);
    return {
      image: urls[0] || '/assets/products/lapp_1.png',
      images: urls.length ? urls : ['/assets/products/lapp_1.png']
    };
  }
  const str = String(raw).trim();
  if (!str) {
    return {
      image: '/assets/products/lapp_1.png',
      images: ['/assets/products/lapp_1.png']
    };
  }
  if (str.startsWith('[')) {
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const urls = parsed.map((x) => String(x).trim()).filter(Boolean);
        if (urls.length > 0) return { image: urls[0], images: urls };
      }
    } catch {
      // fall through
    }
  }
  const list = str.split(',').map((x) => x.trim()).filter(Boolean);
  return {
    image: list[0] || '/assets/products/lapp_1.png',
    images: list.length ? list : ['/assets/products/lapp_1.png']
  };
}

export function mapSupabaseRow(row) {
  const { image, images } = extractImageMeta(row);
  const coreCombined = [row.core, row.cross_section ? `${row.cross_section} Sqmm` : null].filter(Boolean).join(' ');
  return {
    id: `sb-${row.part_no || row.sl_no}`,
    slNo: row.sl_no,
    make: row.make,
    makeGroup: row.make_group,
    productGroup: row.product_group,
    partNo: row.part_no,
    title: row.description || row.part_no,
    subtitle: row.product_description || `${row.make_group || ''} • ${row.product_group || ''}`.trim(),
    core: coreCombined || row.core || '',
    protective: row.protective || '',
    crossSection: row.cross_section || '',
    colour: row.colour || '',
    listPrice: Number(row.list_price || 0),
    priceOnRequest: Boolean(row.price_on_request),
    uom: row.uom || 'M',
    discount: Number(row.discount || 0),
    moq: Number(row.moq || 100),
    od: row.od || '',
    weight: row.weight || '',
    stockStatus: row.stock_status || 'Ex-Stock',
    inStock: (row.stock_status || 'Ex-Stock').toLowerCase() !== 'out of stock',
    image,
    images,
    specs: row.technical_data || {}
  };
}

export async function fetchAllSupabaseProducts() {
  if (!supabase) return [];
  const pageSize = 1000;
  let offset = 0;
  const all = [];
  for (;;) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('sl_no', { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    if (!data || data.length === 0) break;
    all.push(...data.map(mapSupabaseRow));
    if (data.length < pageSize) break;
    offset += pageSize;
  }
  return all;
}
