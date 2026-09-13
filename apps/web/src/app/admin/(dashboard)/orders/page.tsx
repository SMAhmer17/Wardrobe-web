"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { OrderStatusBadge } from "@/components/admin/order-status-badge";
import { useOrders, useOrderStore, type Order, type OrderStatus } from "@/lib/order-store";
import { formatPKR } from "@/lib/mock-products";
import { cn } from "@/lib/utils";

export default function AdminOrdersPage() {
  return (
    <React.Suspense fallback={null}>
      <AdminOrdersContent />
    </React.Suspense>
  );
}

function AdminOrdersContent() {
  const orders = useOrders();
  const updateStatus = useOrderStore((state) => state.updateStatus);
  const highlight = useSearchParams().get("highlight");
  const [viewing, setViewing] = React.useState<Order | null>(null);

  React.useEffect(() => {
    useOrderStore.getState().fetchAll();
  }, []);

  async function handleStatusChange(id: string, status: OrderStatus) {
    try {
      await updateStatus(id, status);
      toast.success(`Order ${id} marked as ${status}.`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update order."
      );
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {orders.length} {orders.length === 1 ? "order" : "orders"} placed on
        the storefront
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-border/60">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  No orders yet. Place one on the storefront to see it here.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow
                  key={order.id}
                  className={cn(order.id === highlight && "bg-accent/20")}
                >
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {order.customer.name || "—"}
                  </TableCell>
                  <TableCell>
                    {order.items.reduce((sum, i) => sum + i.qty, 0)}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatPKR(order.subtotal)}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={order.status}
                      onValueChange={(v) =>
                        handleStatusChange(order.id, v as OrderStatus)
                      }
                    >
                      <SelectTrigger size="sm" className="w-36">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="shipped">Shipped</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`View order ${order.id}`}
                      onClick={() => setViewing(order)}
                    >
                      <Eye className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!viewing} onOpenChange={(open) => !open && setViewing(null)}>
        <DialogContent>
          {viewing && (
            <>
              <DialogHeader>
                <DialogTitle>Order {viewing.id}</DialogTitle>
                <DialogDescription>
                  Placed {new Date(viewing.createdAt).toLocaleString()}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-1 text-sm">
                <p className="font-medium">{viewing.customer.name}</p>
                <p className="text-muted-foreground">{viewing.customer.email}</p>
                <p className="text-muted-foreground">{viewing.customer.phone}</p>
                <p className="text-muted-foreground">
                  {viewing.customer.address}, {viewing.customer.city}
                </p>
                <p className="text-muted-foreground">
                  Payment: {viewing.paymentMethod === "cod" ? "Cash on Delivery" : "JazzCash / Easypaisa"}
                </p>
              </div>

              <Separator />

              <div className="space-y-2">
                {viewing.items.map((item) => (
                  <div
                    key={item.lineId}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">
                      {item.name}
                      {item.size ? ` (${item.size})` : ""} × {item.qty}
                    </span>
                    <span>{formatPKR(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span>{formatPKR(viewing.subtotal)}</span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-sm text-muted-foreground">Status</span>
                <OrderStatusBadge status={viewing.status} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
