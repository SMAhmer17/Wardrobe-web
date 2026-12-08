"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FeaturedCarousel } from "@/components/featured-carousel";
import { HeroCarousel } from "@/components/hero-carousel";
import { CategoryCircles } from "@/components/category-circles";
import { RatingBar } from "@/components/rating-bar";
import { CustomerReviews } from "@/components/customer-reviews";
import { useProducts, useProductsByCategory } from "@/lib/product-store";

export default function Home() {
  const products = useProducts();
  const bestSellers = useProductsByCategory("best-sellers");

  return (
    <main className="flex-1">
      <HeroCarousel />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="pt-12"
      >
        <CategoryCircles />
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            New Arrivals
          </h2>
          <Button variant="link" className="px-0" asChild>
            <Link href="/category/new-arrivals">Shop all</Link>
          </Button>
        </div>
        <FeaturedCarousel products={products} />
      </motion.section>

      {bestSellers.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Best Sellers
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Loved again and again: the pieces our customers keep coming
                back for.
              </p>
            </div>
            <Button variant="link" className="px-0" asChild>
              <Link href="/category/best-sellers">Shop all</Link>
            </Button>
          </div>
          <FeaturedCarousel products={bestSellers} />
        </motion.section>
      )}

      <RatingBar />

      <div className="pt-16">
        <CustomerReviews />
      </div>
    </main>
  );
}
