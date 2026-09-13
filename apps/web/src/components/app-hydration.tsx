"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/cart-store";
import { useProductStore } from "@/lib/product-store";
import { useBannerStore } from "@/lib/banner-store";
import { useWishlistStore } from "@/lib/wishlist-store";

// Cart and Wishlist are guest/per-device state persisted to localStorage,
// which doesn't exist during SSR, so hydration is triggered manually here
// once after mount. Products and banners are public and no longer persisted
// locally at all — fetched fresh from the backend API on every app mount.
// Orders are admin-only (guarded on the backend) and are fetched directly
// by the admin pages that need them instead, not globally here.
export function AppHydration() {
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
    useProductStore.getState().fetchAll();
    useBannerStore.getState().fetchAll();
  }, []);
  return null;
}
