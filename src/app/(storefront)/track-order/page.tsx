"use client";

import * as React from "react";
import { CheckCircle2, Circle, PackageSearch, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useOrderStore, type Order, type OrderStatus } from "@/lib/order-store";
import { formatPKR } from "@/lib/mock-products";

const STATUS_STEPS: { key: OrderStatus; label: string }[] = [
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

function stepsForOrder(order: Order) {
  const currentIndex = STATUS_STEPS.findIndex((s) => s.key === order.status);
  return [
    { label: "Order Placed", done: true },
    ...STATUS_STEPS.map((s, i) => ({
      label: s.label,
      done: i <= currentIndex,
    })),
  ];
}

export default function TrackOrderPage() {
  const orders = useOrderStore((state) => state.orders);
  const [loading, setLoading] = React.useState(false);
  const [searched, setSearched] = React.useState(false);
  const [order, setOrder] = React.useState<Order | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const orderId = String(formData.get("orderId") ?? "").trim().toUpperCase();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    setLoading(true);
    setSearched(false);
    setOrder(null);
    setTimeout(() => {
      const found = orders.find(
        (o) =>
          o.id.toUpperCase() === orderId &&
          o.customer.email.trim().toLowerCase() === email
      );
      setOrder(found ?? null);
      setSearched(true);
      setLoading(false);
    }, 700);
  }

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Track Your Order
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Enter your order number and the email used at checkout to see the
            latest status.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="orderId">Order Number</Label>
              <Input
                id="orderId"
                name="orderId"
                placeholder="e.g. WD-10234"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <Button type="submit" size="lg" disabled={loading}>
              {loading ? "Searching…" : "Track Order"}
            </Button>
          </form>

          {searched && !order && (
            <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 flex flex-col items-center rounded-xl border border-border/60 p-8 text-center duration-500">
              <SearchX className="size-8 text-muted-foreground" />
              <p className="mt-3 font-medium">No matching order found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Double-check the order number and email — they must match
                what you used at checkout.
              </p>
            </div>
          )}

          {order && (
            <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 rounded-xl border border-border/60 p-6 duration-500">
              <div className="flex items-center gap-2">
                <PackageSearch className="size-5 text-primary" />
                <p className="font-medium">Order {order.id}</p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Placed {new Date(order.createdAt).toLocaleDateString()}
              </p>

              <div className="mt-6 space-y-5">
                {stepsForOrder(order).map((step, i, arr) => (
                  <div key={step.label} className="flex items-start gap-3">
                    {step.done ? (
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    ) : (
                      <Circle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                    )}
                    <p
                      className={cn(
                        "font-medium",
                        !step.done && "text-muted-foreground"
                      )}
                    >
                      {step.label}
                    </p>
                    {i < arr.length - 1 && (
                      <span className="sr-only">, then</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-border/60 pt-4">
                {order.items.map((item) => (
                  <div
                    key={item.lineId}
                    className="flex items-center justify-between py-1 text-sm"
                  >
                    <span className="text-muted-foreground">
                      {item.name} × {item.qty}
                    </span>
                    <span>{formatPKR(item.price * item.qty)}</span>
                  </div>
                ))}
                <div className="mt-2 flex items-center justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatPKR(order.subtotal)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
