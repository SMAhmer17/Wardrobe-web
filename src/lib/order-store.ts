import { create } from "zustand";
import { persist } from "zustand/middleware";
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

function generateOrderId() {
  return `WD-${Math.floor(10000 + Math.random() * 90000)}`;
}

type OrderState = {
  orders: Order[];
  placeOrder: (input: {
    customer: OrderCustomer;
    paymentMethod: Order["paymentMethod"];
    items: CartItem[];
    subtotal: number;
  }) => Order;
  updateStatus: (id: string, status: OrderStatus) => void;
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      placeOrder: (input) => {
        const order: Order = {
          id: generateOrderId(),
          createdAt: new Date().toISOString(),
          status: "processing",
          ...input,
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },
      updateStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id ? { ...o, status } : o
          ),
        })),
    }),
    { name: "wardrobe-orders", skipHydration: true }
  )
);

export function useOrders() {
  return useOrderStore((state) => state.orders);
}

export function useOrderById(id: string) {
  return useOrderStore((state) => state.orders.find((o) => o.id === id));
}
