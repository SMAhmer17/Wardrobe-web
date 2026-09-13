"use client";

import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/cart-store";
import { formatPKR } from "@/lib/mock-products";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQty = useCartStore((state) => state.updateQty);
  const removeItem = useCartStore((state) => state.removeItem);

  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  if (items.length === 0) {
    return (
      <main className="flex-1">
        <section className="mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
            <ShoppingBag className="size-7 text-muted-foreground" />
          </div>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">
            Your cart is empty
          </h1>
          <p className="mt-2 text-muted-foreground">
            Looks like you haven&apos;t added anything yet.
          </p>
          <Button size="lg" className="mt-8 rounded-full px-8" asChild>
            <Link href="/category/new-arrivals">Start Shopping</Link>
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Your Cart</h1>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="divide-y divide-border/60 lg:col-span-2">
            {items.map((item) => (
              <div key={item.lineId} className="flex gap-4 py-5 first:pt-0">
                <Skeleton className="size-24 shrink-0 rounded-lg" />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-medium hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {[item.size, item.color].filter(Boolean).join(" / ")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.lineId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-sm"
                        onClick={() =>
                          updateQty(item.lineId, item.qty - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3.5" />
                      </Button>
                      <span className="w-5 text-center text-sm font-medium">
                        {item.qty}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-sm"
                        onClick={() =>
                          updateQty(item.lineId, item.qty + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3.5" />
                      </Button>
                    </div>
                    <span className="font-medium">
                      {formatPKR(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border/60 p-6">
              <h2 className="font-semibold">Order Summary</h2>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPKR(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Shipping and payment options calculated at checkout.
              </p>
              <Separator className="my-4" />
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <Button size="lg" className="mt-6 w-full" asChild>
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
