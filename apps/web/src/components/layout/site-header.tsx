"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, ShoppingBag, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { SearchSheet } from "@/components/search-sheet";
import { NAV_LINKS, SALE_LINK } from "@/lib/nav";
import { useCartCount } from "@/lib/cart-store";
import { useWishlistCount } from "@/lib/wishlist-store";

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
      {count > 9 ? "9+" : count}
    </span>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-xl font-semibold tracking-tight">
                  Wardrobe
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4 pb-6">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-md px-3 py-2.5 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href={SALE_LINK.href}
                    className="rounded-md px-3 py-2.5 text-base font-semibold text-primary transition-colors hover:bg-primary/10"
                  >
                    {SALE_LINK.label}
                  </Link>
                </SheetClose>
                {/* Track Order — disabled for now, no backend to check order status against */}
                <SheetClose asChild>
                  <Link
                    href="/wishlist"
                    className="rounded-md px-3 py-2.5 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    Wishlist
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link
          href="/"
          className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          Wardrobe
        </Link>

        {/* Desktop nav */}
        <DesktopNav />

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <SearchSheet />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Wishlist"
            className="relative hidden sm:inline-flex"
            asChild
          >
            <Link href="/wishlist">
              <Heart className="size-5" />
              <CountBadge count={wishlistCount} />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Cart"
            className="relative"
            asChild
          >
            <Link href="/cart">
              <ShoppingBag className="size-5" />
              <CountBadge count={cartCount} />
            </Link>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
