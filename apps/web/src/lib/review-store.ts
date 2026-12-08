import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { apiFetch } from "@/lib/api";

export type Review = {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  body: string;
  createdAt: string;
  featured: boolean;
};

export type FeaturedReview = Review & { productName: string };

type ReviewState = {
  reviewsByProduct: Record<string, Review[]>;
  featuredReviews: FeaturedReview[];
  fetchForProduct: (productId: string) => Promise<void>;
  fetchFeatured: () => Promise<void>;
  addReview: (input: {
    productId: string;
    authorName: string;
    rating: number;
    body: string;
    turnstileToken: string;
  }) => Promise<void>;
  setFeatured: (
    id: string,
    productId: string,
    featured: boolean
  ) => Promise<void>;
  deleteReview: (id: string, productId: string) => Promise<void>;
};

export const useReviewStore = create<ReviewState>()((set) => ({
  reviewsByProduct: {},
  featuredReviews: [],
  fetchForProduct: async (productId) => {
    const reviews = await apiFetch<Review[]>(
      `/reviews?productId=${productId}`
    );
    set((state) => ({
      reviewsByProduct: { ...state.reviewsByProduct, [productId]: reviews },
    }));
  },
  fetchFeatured: async () => {
    const featuredReviews = await apiFetch<FeaturedReview[]>(
      "/reviews/featured"
    );
    set({ featuredReviews });
  },
  addReview: async (input) => {
    const review = await apiFetch<Review>("/reviews", {
      method: "POST",
      body: JSON.stringify(input),
    });
    set((state) => ({
      reviewsByProduct: {
        ...state.reviewsByProduct,
        [input.productId]: [
          review,
          ...(state.reviewsByProduct[input.productId] ?? []),
        ],
      },
    }));
  },
  setFeatured: async (id, productId, featured) => {
    const updated = await apiFetch<Review>(`/reviews/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ featured }),
    });
    set((state) => ({
      reviewsByProduct: {
        ...state.reviewsByProduct,
        [productId]: (state.reviewsByProduct[productId] ?? []).map((r) =>
          r.id === id ? updated : r
        ),
      },
    }));
  },
  deleteReview: async (id, productId) => {
    await apiFetch(`/reviews/${id}`, { method: "DELETE" });
    set((state) => ({
      reviewsByProduct: {
        ...state.reviewsByProduct,
        [productId]: (state.reviewsByProduct[productId] ?? []).filter(
          (r) => r.id !== id
        ),
      },
    }));
  },
}));

export function useReviewsForProduct(productId: string) {
  return useReviewStore(
    useShallow((state) => state.reviewsByProduct[productId] ?? [])
  );
}

export function useFeaturedReviews() {
  return useReviewStore(useShallow((state) => state.featuredReviews));
}
