import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistState = {
  productIds: string[];
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  toggle: (id: string) => void;
  remove: (id: string) => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      productIds: [],
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      toggle: (id) =>
        set((state) => ({
          productIds: state.productIds.includes(id)
            ? state.productIds.filter((p) => p !== id)
            : [...state.productIds, id],
        })),
      remove: (id) =>
        set((state) => ({
          productIds: state.productIds.filter((p) => p !== id),
        })),
    }),
    {
      name: "wardrobe-wishlist",
      skipHydration: true,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export function useIsWishlisted(id: string) {
  return useWishlistStore((state) => state.productIds.includes(id));
}

export function useWishlistCount() {
  return useWishlistStore((state) => state.productIds.length);
}
