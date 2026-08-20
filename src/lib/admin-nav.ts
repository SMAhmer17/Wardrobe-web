import { LayoutDashboard, Shirt, Tag, ShoppingBag, GalleryHorizontal } from "lucide-react";

export const ADMIN_NAV_LINKS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Shirt },
  { label: "Banners", href: "/admin/banners", icon: GalleryHorizontal },
  { label: "Discounts", href: "/admin/discounts", icon: Tag },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
] as const;
