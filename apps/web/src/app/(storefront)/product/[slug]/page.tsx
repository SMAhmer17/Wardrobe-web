"use client";

import * as React from "react";
import { useParams, notFound } from "next/navigation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { AddToCartForm } from "@/components/add-to-cart-form";
import { formatPKR, totalStock } from "@/lib/mock-products";
import { useProductBySlug, useProductStoreHydrated } from "@/lib/product-store";
import { getDisplayImages } from "@/lib/placeholder-image";
import { ImageZoom } from "@/components/image-zoom";
import { RelatedProducts } from "@/components/related-products";
import { ProductReviews } from "@/components/product-reviews";
import { cn } from "@/lib/utils";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const product = useProductBySlug(params.slug);
  const hydrated = useProductStoreHydrated();

  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (product) document.title = `${product.name} | Wardrobe`;
  }, [product]);

  React.useEffect(() => {
    if (!api) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial sync of active thumbnail on mount
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  // Admin-added products only exist in localStorage — wait for the store to
  // rehydrate before deciding a slug is genuinely missing, otherwise a fresh
  // page load would 404 on products that exist but haven't loaded yet.
  if (!hydrated && !product) {
    return (
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <Skeleton className="aspect-3/4 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-2/3" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (!product) notFound();

  const badge = product.tags.includes("sale")
    ? "Sale"
    : product.tags.includes("new-arrivals")
      ? "New"
      : null;
  const images = getDisplayImages(product, 3);

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="animate-in fade-in slide-in-from-bottom-4 grid grid-cols-1 gap-10 duration-500 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div className="relative">
            <Carousel className="w-full" setApi={setApi}>
              <CarouselContent>
                {images.map((src, i) => (
                  <CarouselItem key={i}>
                    <ImageZoom
                      src={src}
                      alt={`${product.name} photo ${i + 1}`}
                      className="aspect-2/3 w-full shadow-lg"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              {images.length > 1 && (
                <>
                  <CarouselPrevious className="left-3 bg-background/90 shadow-md" />
                  <CarouselNext className="right-3 bg-background/90 shadow-md" />
                </>
              )}
            </Carousel>

            {images.length > 1 && (
              <div className="mt-3 flex justify-center gap-2">
                {images.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => api?.scrollTo(i)}
                    aria-label={`View photo ${i + 1}`}
                    className={cn(
                      "size-14 shrink-0 overflow-hidden ring-2 transition-all",
                      current === i
                        ? "ring-primary"
                        : "opacity-60 ring-transparent hover:opacity-100"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- data URLs (uploads or generated placeholders), not optimizable by next/image */}
                    <img
                      src={src}
                      alt=""
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {badge && (
              <Badge
                className={
                  badge === "Sale"
                    ? "gradient-brand absolute top-4 left-4 border-0 text-white"
                    : "gradient-warm absolute top-4 left-4 border-0 text-white"
                }
              >
                {badge}
              </Badge>
            )}
          </div>

          {/* Details */}
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              {product.name}
            </h1>
            <div className="mt-3 flex items-center gap-3">
              {product.compareAtPrice ? (
                <>
                  <span className="text-xl font-semibold text-primary">
                    {formatPKR(product.price)}
                  </span>
                  <span className="text-base text-muted-foreground line-through">
                    {formatPKR(product.compareAtPrice)}
                  </span>
                </>
              ) : (
                <span className="text-xl font-semibold">
                  {formatPKR(product.price)}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm">
              {(() => {
                const stock = totalStock(product);
                return stock > 0 ? (
                  <span className="text-muted-foreground">
                    {stock <= 5 ? `Only ${stock} left in stock` : "In stock"}
                  </span>
                ) : (
                  <span className="font-medium text-primary">Out of stock</span>
                );
              })()}
            </p>
            <p className="mt-4 text-muted-foreground">{product.description}</p>

            <div className="mt-8">
              <AddToCartForm product={product} />
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Cash on delivery available. Delivery times and payment options
              are confirmed at checkout.
            </p>
          </div>
        </div>
      </section>

      <ProductReviews productId={product.id} />
      <RelatedProducts product={product} />
    </main>
  );
}
