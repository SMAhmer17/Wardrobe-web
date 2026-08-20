"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SALE_LINK } from "@/lib/nav";

// Track Order — disabled for now, no backend to check order status against
const LINKS = [...NAV_LINKS, SALE_LINK];

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-6 lg:flex">
      {LINKS.map((link) => {
        const active = isActivePath(pathname, link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-sm font-medium text-foreground transition-colors",
              active
                ? "gradient-brand-text font-semibold"
                : "gradient-brand-text-hover"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
