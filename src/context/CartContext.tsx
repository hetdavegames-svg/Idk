import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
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
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);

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
