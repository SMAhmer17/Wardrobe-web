import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/lib/order-store";

const STATUS_STYLES: Record<OrderStatus, string> = {
  processing: "bg-secondary text-secondary-foreground",
  shipped: "bg-accent text-accent-foreground",
  delivered: "bg-primary text-primary-foreground",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge className={STATUS_STYLES[status]}>{STATUS_LABELS[status]}</Badge>
  );
}
