import { create } from "zustand";
import { apiFetch } from "@/lib/api";
import type { CartItem } from "@/lib/cart-store";

export type OrderStatus = "processing" | "shipped" | "delivered";

export type OrderCustomer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
};

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: OrderCustomer;
  paymentMethod: "cod" | "jazzcash";
  items: CartItem[];
  subtotal: number;
};

type OrderState = {
  orders: Order[];
  hasHydrated: boolean;
  fetchAll: () => Promise<void>;
  placeOrder: (input: {
    customer: OrderCustomer;
    paymentMethod: Order["paymentMethod"];
    items: CartItem[];
    subtotal: number;
    turnstileToken: string;
  }) => Promise<Order>;
  updateStatus: (id: string, status: OrderStatus) => Promise<void>;
  trackOrder: (orderId: string, email: string) => Promise<Order>;
};

export const useOrderStore = create<OrderState>()((set) => ({
  orders: [],
  hasHydrated: false,
  fetchAll: async () => {
    const orders = await apiFetch<Order[]>("/orders");
    set({ orders, hasHydrated: true });
  },
  placeOrder: async (input) => {
    const order = await apiFetch<Order>("/orders", {
      method: "POST",
      body: JSON.stringify(input),
    });
    set((state) => ({ orders: [order, ...state.orders] }));
    return order;
  },
  updateStatus: async (id, status) => {
    const updated = await apiFetch<Order>(`/orders/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    set((state) => ({
      orders: state.orders.map((o) => (o.id === id ? updated : o)),
    }));
  },
  trackOrder: (orderId, email) =>
    apiFetch<Order>(
      `/orders/track?orderId=${encodeURIComponent(orderId)}&email=${encodeURIComponent(email)}`
    ),
}));

export function useOrders() {
  return useOrderStore((state) => state.orders);
}

export function useOrderById(id: string) {
  return useOrderStore((state) => state.orders.find((o) => o.id === id));
}
