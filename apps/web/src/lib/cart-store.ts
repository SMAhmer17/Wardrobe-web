import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  lineId: string;
  slug: string;
  name: string;
  price: number;
  size?: string;
  color?: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "lineId">) => void;
  removeItem: (lineId: string) => void;
  updateQty: (lineId: string, qty: number) => void;
  clearCart: () => void;
};

function makeLineId(slug: string, size?: string, color?: string) {
  return [slug, size ?? "", color ?? ""].join("::");
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const lineId = makeLineId(item.slug, item.size, item.color);
          const existing = state.items.find((i) => i.lineId === lineId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.lineId === lineId ? { ...i, qty: i.qty + item.qty } : i
              ),
            };
          }
          return { items: [...state.items, { ...item, lineId }] };
        }),
      removeItem: (lineId) =>
        set((state) => ({
          items: state.items.filter((i) => i.lineId !== lineId),
        })),
      updateQty: (lineId, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.lineId !== lineId)
              : state.items.map((i) =>
                  i.lineId === lineId ? { ...i, qty } : i
                ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: "wardrobe-cart", skipHydration: true }
  )
);

export function useCartCount() {
  return useCartStore((state) =>
    state.items.reduce((sum, i) => sum + i.qty, 0)
  );
}

export function useCartSubtotal() {
  return useCartStore((state) =>
    state.items.reduce((sum, i) => sum + i.qty * i.price, 0)
  );
}
