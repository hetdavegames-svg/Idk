import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { supabase } from '@/supabase';
import { PRODUCTS, type Weight } from '@/data/products';

export type CartItem = { slug: string; weight: Weight; qty: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  isOpen: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, weight: Weight) => void;
  remove: (slug: string, weight: Weight) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => { try { return JSON.parse(localStorage.getItem('tulsi-cart') || '[]'); } catch { return []; } });
  const [email, setEmail] = useState('');
  const loadedFor = useRef('');
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user?.email || ''));
    const { data } = supabase.auth.onAuthStateChange((_e, session) => setEmail(session?.user?.email || ''));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!email || loadedFor.current === email) return;
    loadedFor.current = email;
    supabase.from('carts').select('items').eq('email', email).maybeSingle().then(({ data }) => {
      const server = (data?.items || []) as CartItem[];
      if (server.length) setItems(server);
    });
  }, [email]);
  useEffect(() => {
    localStorage.setItem('tulsi-cart', JSON.stringify(items));
    if (!email) return;
    const t = window.setTimeout(() => {
      supabase.from('carts').upsert({ email, items, updated_at: new Date().toISOString() }).then(() => {});
    }, 600);
    return () => window.clearTimeout(t);
  }, [items, email]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, i) => sum + i.qty, 0),
      isOpen,
      setOpen,
      add: (slug, weight) =>
        setItems((prev) => {
          const found = prev.find((i) => i.slug === slug && i.weight === weight);
          return found
            ? prev.map((i) =>
                i.slug === slug && i.weight === weight ? { ...i, qty: i.qty + 1 } : i
              )
            : [...prev, { slug, weight, qty: 1 }];
        }),
      remove: (slug, weight) =>
        setItems((prev) =>
          prev
            .map((i) =>
              i.slug === slug && i.weight === weight ? { ...i, qty: i.qty - 1 } : i
            )
            .filter((i) => i.qty > 0)
        ),
      clear: () => setItems([]),
    }),
    [items, isOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export function productName(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug)?.name ?? slug;
}
