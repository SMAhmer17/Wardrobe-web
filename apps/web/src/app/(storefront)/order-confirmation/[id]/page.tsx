"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/cart-store";
import type { Order } from "@/lib/order-store";
import { formatPKR } from "@/lib/mock-products";

export function readStoredOrder(id: string): Order | null {
  try {
    const raw = sessionStorage.getItem(`order:${id}`);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
}

export default function OrderConfirmationPage() {
  const params = useParams<{ id: string }>();
  const clearCart = useCartStore((state) => state.clearCart);
  const [order, setOrder] = React.useState<Order | null | undefined>(
    undefined
  );

  React.useEffect(() => {
    const found = readStoredOrder(params.id);
    setOrder(found);
    // Only this browser (the one that just placed the order) has it stashed
    // in sessionStorage — that's the signal it's safe to clear the cart here.
    if (found) clearCart();
  }, [params.id, clearCart]);

  if (order === undefined) {
    return null;
  }

  return (
    <main className="flex-1">
      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="gradient-warm animate-in fade-in zoom-in-75 flex size-16 items-center justify-center rounded-full text-white duration-500">
          <CheckCircle2 className="size-8" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
          Your order has been placed
        </h1>
        <p className="mt-2 text-muted-foreground">
          Order{" "}
          <span className="font-medium text-foreground">{params.id}</span>{" "}
          is confirmed. We&apos;ll be in touch to confirm delivery details.
        </p>

        {order ? (
          <div className="mt-8 w-full rounded-xl border border-border/60 p-6 text-left">
            {order.items.map((item) => (
              <div
                key={item.lineId}
                className="flex items-center justify-between py-2 text-sm"
              >
                <span className="text-muted-foreground">
                  {item.name}
                  {item.size ? ` (${item.size})` : ""} × {item.qty}
                </span>
                <span className="font-medium">
                  {formatPKR(item.price * item.qty)}
                </span>
              </div>
            ))}
            <Separator className="my-3" />
            <div className="flex items-center justify-between font-semibold">
              <span>Total</span>
              <span>{formatPKR(order.subtotal)}</span>
            </div>
          </div>
        ) : (
          <p className="mt-6 max-w-sm text-sm text-muted-foreground">
            To view your order details, use{" "}
            <Link href="/track-order" className="underline underline-offset-2">
              Track Order
            </Link>{" "}
            with the order number and email you used at checkout.
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="rounded-full px-8" asChild>
            <Link href="/category/new-arrivals">Continue Shopping</Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
            <Link href="/">Go to Home</Link>
          </Button>
        </div>

        <Link
          href="/track-order"
          className="mt-6 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground"
        >
          Track this order
        </Link>
      </section>
    </main>
  );
}
