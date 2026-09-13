"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useCartStore } from "@/lib/cart-store";
import { SIZE_PRESETS, type Product } from "@/lib/mock-products";

export function AddToCartForm({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [size, setSize] = React.useState<string>("");
  const [color, setColor] = React.useState<string>("");
  const [qty, setQty] = React.useState(1);
  const [sizeError, setSizeError] = React.useState(false);
  const allSizes = React.useMemo(
    () =>
      Array.from(
        new Set([...SIZE_PRESETS[product.category], ...product.sizes])
      ),
    [product.category, product.sizes]
  );

  const maxQty = product.sizes.length > 0
    ? (size ? (product.stock[size] ?? 0) : Infinity)
    : (product.stock.default ?? 0);

  function handleAddToCart() {
    if (product.sizes.length > 0 && !size) {
      setSizeError(true);
      toast.error("Please select a size.");
      return;
    }
    setSizeError(false);
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size: size || undefined,
      color: color || undefined,
      qty: Math.min(qty, maxQty),
    });
    toast.success(`Added ${product.name} to cart.`, {
      action: {
        label: "View Cart",
        onClick: () => {
          router.push("/cart");
        },
      },
    });
  }

  return (
    <div className="space-y-6">
      {product.sizes.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-medium">
            Size {sizeError && <span className="text-primary">(required)</span>}
          </p>
          <ToggleGroup
            type="single"
            variant="outline"
            value={size}
            onValueChange={(value) => {
              if (value) {
                setSize(value);
                setSizeError(false);
                setQty(1);
              }
            }}
            className="flex-wrap justify-start"
          >
            {allSizes.map((s) => {
              const available = (product.stock[s] ?? 0) > 0;
              return (
                <ToggleGroupItem
                  key={s}
                  value={s}
                  disabled={!available}
                  aria-label={available ? s : `${s} out of stock`}
                  className="min-w-12 disabled:line-through"
                >
                  {s}
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>
        </div>
      )}

      {product.colors && product.colors.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-medium">
            Color{color ? `: ${color}` : ""}
          </p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-label={c.name}
                aria-pressed={color === c.name}
                onClick={() => setColor(c.name)}
                className={`size-8 rounded-full border-2 transition-transform ${
                  color === c.name
                    ? "scale-110 border-primary"
                    : "border-border"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="mb-2 text-sm font-medium">Quantity</p>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            <Minus className="size-4" />
          </Button>
          <span className="w-6 text-center font-medium">{qty}</span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            disabled={qty >= maxQty}
            aria-label="Increase quantity"
          >
            <Plus className="size-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          size="lg"
          className="flex-1"
          onClick={handleAddToCart}
          disabled={maxQty <= 0}
        >
          {maxQty <= 0 ? "Out of Stock" : "Add to Cart"}
        </Button>
        <Button size="lg" variant="outline" className="flex-1" asChild>
          <Link href="/cart">View Cart</Link>
        </Button>
      </div>
    </div>
  );
}
