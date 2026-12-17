
import { supabase } from '../supabase';
import { PRODUCTS } from './products';
export const PRICE_MAP: Record<string, Record<string, number>> = {
  'potato-chips': { '250g': 100, '500g': 200, '1kg': 400 },
  'potato-katri': { '250g': 100, '500g': 200, '1kg': 400 },
  'sabudana-chakri': { '250g': 70, '500g': 140, '1kg': 280 },
};
export const STOCK_MAP: Record<string, boolean> = { 'potato-chips': true, 'potato-katri': true, 'sabudana-chakri': false };
export function priceFor(slug: string, weight: string) { return PRICE_MAP[slug]?.[weight] ?? 0; }
export function isInStock(slug: string) { return STOCK_MAP[slug] !== false; }
export async function loadLiveProducts() {
  try {
    const query = supabase.from('products').select('*').order('sort_order');
    const timeout = new Promise((resolve) => setTimeout(() => resolve({ data: null }), 2500));
    const { data } = (await Promise.race([query, timeout])) as any;
    if (!data || !data.length) return;
    const merged = data.map((row: any) => {
      const old = PRODUCTS.find((p) => p.slug === row.slug);
      PRICE_MAP[row.slug] = row.prices || {};
      STOCK_MAP[row.slug] = row.in_stock !== false;
      return {
        slug: row.slug,
        name: row.name || old?.name || row.slug,
        short: row.description || old?.short || '',
        badge: old?.badge || 'Homemade',
        image: row.image_url || old?.image || '/images/chips.jpeg',
        imageAlt: old?.imageAlt || row.name || '',
        detail: row.description || old?.detail || '',
        fryNote: old?.fryNote || 'Fry at home.',
      };
    });
    PRODUCTS.splice(0, PRODUCTS.length, ...merged);
  } catch {}
}
