"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { QuickViewDialog } from "@/components/quick-view-dialog";
import { formatPKR, type Product } from "@/lib/mock-products";
import { getDisplayImages } from "@/lib/placeholder-image";
import { useIsWishlisted, useWishlistStore } from "@/lib/wishlist-store";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

export function ProductCard({ product }: { product: Product }) {
  const badge = product.tags.includes("sale")
    ? "Sale"
    : product.tags.includes("new-arrivals")
      ? "New"
      : null;
  const image = getDisplayImages(product, 1)[0];
  const wishlisted = useIsWishlisted(product.id);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const [quickViewOpen, setQuickViewOpen] = React.useState(false);

  function handleWishlistClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(
      wishlisted ? `Removed ${product.name} from wishlist.` : `Added ${product.name} to wishlist.`
    );
  }

  function handleQuickViewClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  }

  return (
    <>
      <MotionLink
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        href={`/product/${product.slug}`}
        className="group relative block aspect-4/5 overflow-hidden shadow-md transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- data URLs (uploads or generated placeholders), not optimizable by next/image */}
        <img
          src={image}
          alt={product.name}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {badge && (
          <Badge
            className={
              badge === "Sale"
                ? "gradient-brand absolute top-3 left-3 border-0 text-white"
                : "gradient-warm absolute top-3 left-3 border-0 text-white"
            }
          >
            {badge}
          </Badge>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wishlisted}
            className={cn(
              "flex size-8 items-center justify-center rounded-full bg-white/90 text-foreground shadow-sm transition-all hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100",
              wishlisted && "sm:opacity-100"
            )}
          >
            <Heart
              className={cn(
                "size-4",
                wishlisted ? "fill-primary text-primary" : "text-foreground"
              )}
            />
          </button>

          <button
            type="button"
            onClick={handleQuickViewClick}
            aria-label="Quick view"
            className="flex size-8 items-center justify-center rounded-full bg-white/90 text-foreground shadow-sm transition-all hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <Eye className="size-4" />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pt-10 pb-4">
          <p className="font-heading text-[1.05rem] font-medium text-white">
            {product.name}
          </p>
          <p className="mt-0.5">
            {product.compareAtPrice ? (
              <span className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">
                  {formatPKR(product.price)}
                </span>
                <span className="text-xs text-white/60 line-through">
                  {formatPKR(product.compareAtPrice)}
                </span>
              </span>
            ) : (
              <span className="text-sm text-white/85">
                {formatPKR(product.price)}
              </span>
            )}
          </p>
        </div>
      </MotionLink>

      <QuickViewDialog
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
}
