"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import { useProducts } from "@/lib/product-store";

export default function SearchPage() {
  return (
    <React.Suspense fallback={null}>
      <SearchPageContent />
    </React.Suspense>
  );
}

function SearchPageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const products = useProducts();
  const [query, setQuery] = React.useState(initialQuery);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, query]);

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Search</h1>

        <div className="relative mt-6 max-w-md">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="rounded-full pl-9"
          />
        </div>

        {query.trim() ? (
          <>
            <p className="mt-6 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "result" : "results"} for
              &ldquo;{query}&rdquo;
            </p>

            {results.length === 0 ? (
              <p className="py-16 text-center text-muted-foreground">
                No products found — try a different search.
              </p>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="py-16 text-center text-muted-foreground">
            Start typing to search our products.
          </p>
        )}
      </section>
    </main>
  );
}
