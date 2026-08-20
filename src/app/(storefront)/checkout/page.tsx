"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCartStore } from "@/lib/cart-store";
import { useOrderStore, type Order } from "@/lib/order-store";
import { formatPKR } from "@/lib/mock-products";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const placeOrder = useOrderStore((state) => state.placeOrder);

  const [submitting, setSubmitting] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState<"cod" | "jazzcash">(
    "cod"
  );
  const [order, setOrder] = React.useState<Order | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    // Mock order placement — real order creation wires up once the backend (Phase 4) is in place.
    setTimeout(() => {
      const placed = placeOrder({
        customer: {
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          address: String(formData.get("address") ?? ""),
          city: String(formData.get("city") ?? ""),
        },
        paymentMethod,
        items,
        subtotal,
      });
      setOrder(placed);
      clearCart();
      setSubmitting(false);
    }, 900);
  }

  if (order) {
    return (
      <main className="flex-1">
        <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="gradient-warm animate-in fade-in zoom-in-75 flex size-16 items-center justify-center rounded-full text-white duration-500">
            <CheckCircle2 className="size-8" />
          </div>
          <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
            Order placed successfully
          </h1>
          <p className="mt-2 text-muted-foreground">
            Order <span className="font-medium text-foreground">{order.id}</span>{" "}
            has been placed. This is a mock confirmation — live order
            processing connects once the backend is wired up.
          </p>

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

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" className="rounded-full px-8" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
              <Link href="/track-order">Track Order</Link>
            </Button>
          </div>
        </section>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex-1">
        <section className="mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight">
            Your cart is empty
          </h1>
          <p className="mt-2 text-muted-foreground">
            Add something to your cart before checking out.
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
        <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
        <p className="mt-2 text-muted-foreground">
          No account needed — just enter your details below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3"
        >
          <div className="space-y-6 lg:col-span-2">
            <div>
              <h2 className="font-semibold">Contact & Shipping</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" required />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea id="address" name="address" rows={3} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" required />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-semibold">Payment Method</h2>
              <RadioGroup
                value={paymentMethod}
                onValueChange={(v) => setPaymentMethod(v as "cod")}
                className="mt-4 space-y-3"
              >
                <label className="flex items-center gap-3 rounded-lg border border-border/60 p-4">
                  <RadioGroupItem value="cod" id="cod" />
                  <span className="text-sm font-medium">
                    Cash on Delivery
                  </span>
                </label>
                <label className="flex items-center gap-3 rounded-lg border border-border/60 p-4 opacity-50">
                  <RadioGroupItem value="jazzcash" id="jazzcash" disabled />
                  <span className="text-sm font-medium">
                    JazzCash / Easypaisa
                    <span className="ml-2 text-xs text-muted-foreground">
                      Coming soon
                    </span>
                  </span>
                </label>
              </RadioGroup>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border/60 p-6">
              <h2 className="font-semibold">Order Summary</h2>
              <div className="mt-4 space-y-2">
                {items.map((item) => (
                  <div
                    key={item.lineId}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">
                      {item.name} × {item.qty}
                    </span>
                    <span>{formatPKR(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
                {submitting ? "Placing Order…" : "Place Order"}
              </Button>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}
