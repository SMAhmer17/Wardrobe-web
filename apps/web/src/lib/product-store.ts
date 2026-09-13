import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { apiFetch } from "@/lib/api";
import {
  filterProductsByCategory,
  type CategorySlug,
  type Product,
} from "@/lib/mock-products";

type ProductState = {
  products: Product[];
  hasHydrated: boolean;
  fetchAll: () => Promise<void>;
  addProduct: (input: Omit<Product, "id" | "slug"> & { slug?: string }) => Promise<Product>;
  updateProduct: (id: string, patch: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
};

export const useProductStore = create<ProductState>()((set) => ({
  products: [],
  hasHydrated: false,
  fetchAll: async () => {
    const products = await apiFetch<Product[]>("/products");
    set({ products, hasHydrated: true });
  },
  addProduct: async (input) => {
    const product = await apiFetch<Product>("/products", {
      method: "POST",
      body: JSON.stringify(input),
    });
    set((state) => ({ products: [product, ...state.products] }));
    return product;
  },
  updateProduct: async (id, patch) => {
    const updated = await apiFetch<Product>(`/products/${id}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    set((state) => ({
      products: state.products.map((p) => (p.id === id ? updated : p)),
    }));
  },
  deleteProduct: async (id) => {
    await apiFetch(`/products/${id}`, { method: "DELETE" });
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },
}));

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
