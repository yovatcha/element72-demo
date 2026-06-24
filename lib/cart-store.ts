import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Product } from "@/lib/commerce/types";
import { shippingFor } from "@/lib/format";

export type PlacedOrder = { no: string; total: number };

type CartState = {
  lines: CartLine[];
  drawerOpen: boolean;
  lastOrder: PlacedOrder | null;

  add: (product: Product, size: string, color: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  placeOrder: (total: number) => string;

  openDrawer: () => void;
  closeDrawer: () => void;
};

// Mock order-number generator: E72-XXXXXX
function makeOrderNo(): string {
  return "E72-" + Math.floor(100000 + Math.random() * 900000);
}

const lineKey = (id: number, size: string, color: string) =>
  `${id}-${size}-${color}`;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      drawerOpen: false,
      lastOrder: null,

      add: (product, size, color, qty = 1) =>
        set((state) => {
          const key = lineKey(product.id, size, color);
          const existing = state.lines.find((l) => l.key === key);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.key === key ? { ...l, qty: l.qty + qty } : l,
              ),
            };
          }
          return {
            lines: [...state.lines, { key, product, size, color, qty }],
          };
        }),

      setQty: (key, qty) =>
        set((state) => ({
          lines:
            qty <= 0
              ? state.lines.filter((l) => l.key !== key)
              : state.lines.map((l) => (l.key === key ? { ...l, qty } : l)),
        })),

      remove: (key) =>
        set((state) => ({ lines: state.lines.filter((l) => l.key !== key) })),

      clear: () => set({ lines: [] }),

      placeOrder: (total) => {
        const no = makeOrderNo();
        set({ lastOrder: { no, total }, lines: [], drawerOpen: false });
        return no;
      },

      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),
    }),
    {
      name: "element72-cart",
      // Persist only the lines; drawer visibility is ephemeral UI state.
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

// ── Derived selectors ────────────────────────────────────────────────────────
export const selectCount = (s: CartState) =>
  s.lines.reduce((sum, l) => sum + l.qty, 0);

export const selectSubtotal = (s: CartState) =>
  s.lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

export function cartTotals(lines: CartLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const shipping = shippingFor(subtotal);
  return { subtotal, shipping, total: subtotal + shipping };
}
