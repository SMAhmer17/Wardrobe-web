import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import {
  PRODUCTS as SEED_PRODUCTS,
  filterProductsByCategory,
  type CategorySlug,
  type Product,
} from "@/lib/mock-products";

const SEED_IDS = new Set(SEED_PRODUCTS.map((p) => p.id));

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type ProductState = {
  products: Product[];
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  addProduct: (input: Omit<Product, "id" | "slug"> & { slug?: string }) => Product;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
};

export const useProductStore = create<ProductState>()(
  persist(
    (set) => ({
      products: SEED_PRODUCTS,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      addProduct: (input) => {
        const slug = input.slug?.trim() || slugify(input.name);
        const product: Product = {
          ...input,
          id: crypto.randomUUID(),
          slug,
        };
        set((state) => ({ products: [product, ...state.products] }));
        return product;
      },
      updateProduct: (id, patch) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...patch } : p
          ),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
    }),
    {
      name: "wardrobe-products",
      skipHydration: true,
      // Bump this whenever PRODUCTS (mock-products.ts) changes shape or
      // content — keeps seed products in sync with the code on browsers
      // that already have older data cached, while preserving any
      // admin-added products (which have generated, non-seed ids).
      version: 3,
      migrate: (persistedState, version) => {
        const state = persistedState as ProductState;
        if (version >= 3) return state;
        // v3 dropped the "girls" category entirely — discard any persisted
        // product still tagged that way, it no longer matches the Product type.
        const stillValid = (state?.products ?? []).filter(
          (p) => (p.category as string) !== "girls"
        );
        const customProducts = stillValid.filter((p) => !SEED_IDS.has(p.id));
        return { ...state, products: [...customProducts, ...SEED_PRODUCTS] };
      },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export function useProducts() {
  return useProductStore((state) => state.products);
}

export function useProductStoreHydrated() {
  return useProductStore((state) => state.hasHydrated);
}

export function useProductBySlug(slug: string) {
  return useProductStore((state) =>
    state.products.find((p) => p.slug === slug)
  );
}

export function useProductById(id: string) {
  return useProductStore((state) => state.products.find((p) => p.id === id));
}

export function useProductsByCategory(slug: CategorySlug) {
  return useProductStore(
    useShallow((state) => filterProductsByCategory(state.products, slug))
  );
}
