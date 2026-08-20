"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/cart-store";
import { useProductStore } from "@/lib/product-store";
import { useOrderStore } from "@/lib/order-store";
import { useBannerStore } from "@/lib/banner-store";
import { useWishlistStore } from "@/lib/wishlist-store";

// All app state is persisted to localStorage, which doesn't exist during
// SSR, so hydration is skipped in each store and triggered manually here,
// once, after mount — avoids a server/client mismatch on first paint.
export function AppHydration() {
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useProductStore.persist.rehydrate();
    useOrderStore.persist.rehydrate();
    useBannerStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
  }, []);
  return null;
}
