import { create } from "zustand";
import { persist } from "zustand/middleware";
import { findLine } from "../lib/order";
import type { CartLine, Currency, Order } from "../types";

const same = (a: CartLine, b: CartLine) =>
  a.productId === b.productId && a.color === b.color && a.size === b.size;

const stockOf = (line: CartLine) => findLine(line)?.product.stock[line.size] ?? 0;

interface Store {
  currency: Currency;
  lines: CartLine[];
  wishlist: string[];
  orders: Order[];
  bagOpen: boolean;
  quickView: string | null;
  setQuickView: (id: string | null) => void;
  setCurrency: (currency: Currency) => void;
  setBagOpen: (bagOpen: boolean) => void;
  add: (line: CartLine) => void;
  setQuantity: (line: CartLine, quantity: number) => void;
  toggleWish: (id: string) => void;
  completeOrder: (order: Order) => void;
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      currency: "EGP",
      lines: [],
      wishlist: [],
      orders: [],
      bagOpen: false,
      quickView: null,
      setQuickView: (quickView) => set({ quickView }),
      setCurrency: (currency) => set({ currency }),
      setBagOpen: (bagOpen) => set({ bagOpen }),
      add: (line) =>
        set(({ lines }) => {
          const current = lines.find((l) => same(l, line));
          const quantity = Math.min((current?.quantity ?? 0) + line.quantity, stockOf(line));
          if (quantity < 1) return {};
          const next = { ...line, quantity };
          return { bagOpen: true, lines: current ? lines.map((l) => (l === current ? next : l)) : [...lines, next] };
        }),
      setQuantity: (line, quantity) =>
        set(({ lines }) => ({
          lines:
            quantity < 1
              ? lines.filter((l) => !same(l, line))
              : lines.map((l) => (same(l, line) ? { ...l, quantity: Math.min(quantity, stockOf(l)) } : l)),
        })),
      toggleWish: (id) =>
        set(({ wishlist }) => ({
          wishlist: wishlist.includes(id) ? wishlist.filter((w) => w !== id) : [...wishlist, id],
        })),
      completeOrder: (order) => set(({ orders }) => ({ orders: [order, ...orders], lines: [] })),
    }),
    {
      name: "sahel-v1",
      partialize: ({ currency, lines, wishlist, orders }) => ({ currency, lines, wishlist, orders }),
      merge: (saved, current) => {
        const state = { ...current, ...(saved as Partial<Store>) };
        return { ...state, lines: state.lines.filter((l) => findLine(l)) };
      },
    },
  ),
);
