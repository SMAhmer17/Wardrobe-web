"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useProducts } from "@/lib/product-store";

export default function WishlistPage() {
  const productIds = useWishlistStore((state) => state.productIds);
  const products = useProducts();
  const wishlisted = products.filter((p) => productIds.includes(p.id));

  if (wishlisted.length === 0) {
    return (
      <main className="flex-1">
        <section className="mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
            <Heart className="size-7 text-muted-foreground" />
          </div>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">
            Your wishlist is empty
          </h1>
          <p className="mt-2 text-muted-foreground">
            Tap the heart on any product to save it here for later.
          </p>
          <Button size="lg" className="mt-8 rounded-full px-8" asChild>
            <Link href="/category/new-arrivals">Start Browsing</Link>
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Wishlist</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {wishlisted.length} {wishlisted.length === 1 ? "item" : "items"}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {wishlisted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
