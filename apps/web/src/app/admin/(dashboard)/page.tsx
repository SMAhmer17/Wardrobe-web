"use client";

import * as React from "react";
import Link from "next/link";
import { Shirt, Tag, ShoppingBag, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/admin/stat-card";
import { OrderStatusBadge } from "@/components/admin/order-status-badge";
import { useProducts } from "@/lib/product-store";
import { useOrders, useOrderStore } from "@/lib/order-store";
import { formatPKR } from "@/lib/mock-products";

export default function AdminDashboardPage() {
  const products = useProducts();
  const orders = useOrders();

  React.useEffect(() => {
    useOrderStore.getState().fetchAll();
  }, []);

  const onSaleCount = products.filter((p) => p.tags.includes("sale")).length;
  const revenue = orders.reduce((sum, o) => sum + o.subtotal, 0);
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Overview of your store. Live data from the database.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Products" value={String(products.length)} icon={Shirt} gradient="brand" href="/admin/products" />
        <StatCard label="On Sale" value={String(onSaleCount)} icon={Tag} gradient="warm" href="/admin/discounts" />
        <StatCard label="Orders" value={String(orders.length)} icon={ShoppingBag} gradient="violet" href="/admin/orders" />
        <StatCard label="Revenue" value={formatPKR(revenue)} icon={Wallet} gradient="cool" href="/admin/orders" />
      </div>

      <Card className="mt-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <h2 className="font-semibold">Recent Orders</h2>
          <Button variant="link" className="px-0" asChild>
            <Link href="/admin/orders">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No orders placed yet. Orders placed on the storefront will show
              up here.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-left text-muted-foreground">
                    <th className="pb-2 font-medium">Order</th>
                    <th className="pb-2 font-medium">Customer</th>
                    <th className="pb-2 font-medium">Status</th>
                    <th className="pb-2 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border/40 last:border-0">
                      <td className="py-3 font-medium">
                        <Link
                          href={`/admin/orders?highlight=${order.id}`}
                          className="hover:underline"
                        >
                          {order.id}
                        </Link>
                      </td>
                      <td className="py-3 text-muted-foreground">
                        {order.customer.name || "—"}
                      </td>
                      <td className="py-3">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="py-3 text-right font-medium">
                        {formatPKR(order.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
