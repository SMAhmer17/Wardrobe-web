"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { AddToCartForm } from "@/components/add-to-cart-form";
import { formatPKR, type Product } from "@/lib/mock-products";
import { getDisplayImages } from "@/lib/placeholder-image";

export function QuickViewDialog({
  product,
  open,
  onOpenChange,
}: {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const image = getDisplayImages(product, 1)[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid max-w-3xl grid-cols-1 gap-0 overflow-hidden p-0 sm:max-w-3xl md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- data URLs (uploads or generated placeholders), not optimizable by next/image */}
        <img
          src={image}
          alt={product.name}
          className="aspect-4/5 w-full object-cover md:aspect-auto md:h-full"
        />

        <div className="max-h-[80vh] overflow-y-auto p-6">
          <DialogTitle className="text-xl font-bold tracking-tight">
            {product.name}
          </DialogTitle>

          <div className="mt-2 flex items-center gap-3">
            {product.compareAtPrice ? (
              <>
                <span className="text-lg font-semibold text-primary">
                  {formatPKR(product.price)}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  {formatPKR(product.compareAtPrice)}
                </span>
              </>
            ) : (
              <span className="text-lg font-semibold">
                {formatPKR(product.price)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-6">
            <AddToCartForm product={product} />
          </div>

          <Link
            href={`/product/${product.slug}`}
            onClick={() => onOpenChange(false)}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            View full details
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
