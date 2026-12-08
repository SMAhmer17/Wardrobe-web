"use client";

import * as React from "react";
import { useParams, useSearchParams, notFound } from "next/navigation";
import {
  CATEGORY_LABELS,
  isCategorySlug,
  isStyleSlug,
  type CategorySlug,
  type ProductStyle,
} from "@/lib/mock-products";
import { useProductsByCategory } from "@/lib/product-store";
import { ProductCard } from "@/components/product-card";
import { CategorySortSelect } from "@/components/category-sort-select";
import { CategoryPagination } from "@/components/category-pagination";
import { AccessoryTypeFilter } from "@/components/accessory-type-filter";
import { StyleFilter } from "@/components/style-filter";

const PAGE_SIZE = 12;

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const slug = params.slug;

  if (!isCategorySlug(slug)) notFound();

  return (
    <CategoryContent
      slug={slug}
      sort={searchParams.get("sort")}
      page={searchParams.get("page")}
      type={searchParams.get("type")}
      style={searchParams.get("style")}
    />
  );
}

function CategoryContent({
  slug,
  sort,
  page,
  type,
  style,
}: {
  slug: CategorySlug;
  sort: string | null;
  page: string | null;
  type: string | null;
  style: string | null;
}) {
  const categoryProducts = useProductsByCategory(slug);
  const showStyleFilter = slug !== "accessories" && !isStyleSlug(slug);

  React.useEffect(() => {
    document.title = `${CATEGORY_LABELS[slug]} | Wardrobe`;
  }, [slug]);

  let products = [...categoryProducts];
  if (slug === "accessories" && type) {
    products = products.filter((p) => p.accessoryType === type);
  }
  if (showStyleFilter && style) {
    products = products.filter((p) =>
      p.styles.includes(style as ProductStyle)
    );
  }
  if (sort === "price-asc") products.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") products.sort((a, b) => b.price - a.price);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const currentPage = Math.min(
    Math.max(1, Number(page) || 1),
    totalPages
  );
  const pageProducts = products.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 mb-8 flex flex-wrap items-end justify-between gap-4 duration-500">
          <div>
            <h1 className="font-heading text-3xl font-semibold tracking-tight">
              {CATEGORY_LABELS[slug]}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {products.length} {products.length === 1 ? "item" : "items"}
            </p>
          </div>
          <CategorySortSelect />
        </div>

        {slug === "accessories" && <AccessoryTypeFilter />}
        {showStyleFilter && <StyleFilter />}

        {products.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No products in this category yet. Check back soon.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {pageProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <CategoryPagination
              currentPage={currentPage}
              totalPages={totalPages}
            />
          </>
        )}
      </section>
    </main>
  );
}
