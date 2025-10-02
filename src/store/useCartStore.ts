// store/useCartStore.ts
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CartItem = {
  id: string;
  title: string;
  price: number;
  qty: number;
  image?: string;
  slug?: string;
  meta?: Record<string, any>;
};

type CartState = {
  // UI
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;

  // Data
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      // UI
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),

      // Data
      items: [],
      addItem: (item) =>
        set((state) => {
          const idx = state.items.findIndex((i) => i.id === item.id);
          if (idx >= 0) {
            const next = [...state.items];
            next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
            return { items: next };
          }
          return { items: [...state.items, item] };
        }),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      setQty: (id, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, qty: Math.max(1, qty) } : i
          ),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "cart:v1",
      storage: createJSONStorage(() => localStorage),
      // persist only data, not UI flags
      partialize: (state) => ({ items: state.items }),
    }
  )
);

// 🔹 Primitive selectors (stable for SSR)
export const useCartIsOpen = () => useCartStore((s) => s.isOpen);
export const useCartItems = () => useCartStore((s) => s.items);

// Select actions individually (don’t bundle into a new object)
export const useCartOpen = () => useCartStore((s) => s.open);
export const useCartClose = () => useCartStore((s) => s.close);
export const useCartToggle = () => useCartStore((s) => s.toggle);
export const useCartAddItem = () => useCartStore((s) => s.addItem);
export const useCartRemoveItem = () => useCartStore((s) => s.removeItem);
export const useCartSetQty = () => useCartStore((s) => s.setQty);
export const useCartClear = () => useCartStore((s) => s.clear);

// ❌ Remove object-returning helpers like useCartFns/useCartTotals
