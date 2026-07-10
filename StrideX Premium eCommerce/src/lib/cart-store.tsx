import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Product } from "./products";

export type CartItem = {
  product: Product;
  size: string;
  color: string;
  quantity: number;
  key: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (product: Product, opts?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }) => void;
  remove: (key: string) => void;
  update: (key: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, i) => n + i.quantity, 0);
    const subtotal = items.reduce((n, i) => n + i.quantity * i.product.price, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add: (product, opts = {}) => {
        const size = opts.size ?? product.sizes[2];
        const color = opts.color ?? product.colors[0].name;
        const quantity = opts.quantity ?? 1;
        const key = `${product.id}-${size}-${color}`;
        setItems((prev) => {
          const existing = prev.find((p) => p.key === key);
          if (existing) {
            return prev.map((p) => (p.key === key ? { ...p, quantity: p.quantity + quantity } : p));
          }
          return [...prev, { product, size, color, quantity, key }];
        });
        if (opts.openDrawer !== false) setOpen(true);
      },
      remove: (key) => setItems((prev) => prev.filter((p) => p.key !== key)),
      update: (key, quantity) =>
        setItems((prev) =>
          quantity <= 0
            ? prev.filter((p) => p.key !== key)
            : prev.map((p) => (p.key === key ? { ...p, quantity } : p)),
        ),
      clear: () => setItems([]),
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
