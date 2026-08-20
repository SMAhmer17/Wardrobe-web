"use client";

import { motion } from "framer-motion";
import { FeaturedCarousel } from "@/components/featured-carousel";
import { useProducts } from "@/lib/product-store";
import type { Product } from "@/lib/mock-products";

export function RelatedProducts({ product }: { product: Product }) {
  const products = useProducts();

  const related = products
    .filter((p) => p.id !== product.id)
    .filter((p) =>
      product.category === "accessories" && product.accessoryType
        ? p.accessoryType === product.accessoryType
        : p.category === product.category
    )
    .slice(0, 8);

  if (related.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">
        You May Also Like
      </h2>
      <FeaturedCarousel products={related} />
    </motion.section>
  );
}
