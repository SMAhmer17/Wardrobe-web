"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatPKR } from "@/lib/mock-products";
import { getDisplayImages } from "@/lib/placeholder-image";
import { useProducts } from "@/lib/product-store";

const MAX_RESULTS = 6;

export function SearchSheet() {
  const router = useRouter();
  const products = useProducts();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, MAX_RESULTS);
  }, [products, query]);

  function goToResults(q: string) {
    if (!q.trim()) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label="Search"
        onClick={() => setOpen(true)}
      >
        <SearchIcon className="size-5" />
      </Button>

      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border/60 p-5">
          <SheetTitle className="text-sm font-semibold tracking-widest uppercase">
            Search our site
          </SheetTitle>
        </SheetHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            goToResults(query);
          }}
          className="border-b border-border/60 p-5"
        >
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="rounded-full pl-9"
            />
          </div>
        </form>

        <div className="flex-1 overflow-y-auto p-5">
          {query.trim() && (
            <p className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Search results
            </p>
          )}

          {query.trim() && results.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No products found for &ldquo;{query}&rdquo;.
            </p>
          )}

          <ul className="space-y-4">
            {results.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- data URLs (uploads or generated placeholders), not optimizable by next/image */}
                  <img
                    src={getDisplayImages(product, 1)[0]}
                    alt=""
                    className="size-16 shrink-0 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="mt-0.5 flex items-center gap-2">
                      {product.compareAtPrice && (
                        <span className="text-xs text-muted-foreground line-through">
                          {formatPKR(product.compareAtPrice)}
                        </span>
                      )}
                      <span
                        className={
                          product.compareAtPrice
                            ? "text-sm font-semibold text-primary"
                            : "text-sm text-muted-foreground"
                        }
                      >
                        {formatPKR(product.price)}
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {query.trim() && (
          <div className="border-t border-border/60 p-5">
            <button
              type="button"
              onClick={() => goToResults(query)}
              className="gradient-brand-text-hover text-sm font-medium"
            >
              Search for &ldquo;{query}&rdquo; →
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
