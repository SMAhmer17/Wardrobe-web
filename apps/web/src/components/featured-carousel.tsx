"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/mock-products";

export function FeaturedCarousel({ products }: { products: Product[] }) {
  const [autoplayPlugin] = React.useState(() =>
    Autoplay({ delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  return (
    <Carousel
      opts={{ align: "start", loop: true }}
      plugins={[autoplayPlugin]}
      className="px-1"
    >
      <CarouselContent>
        {products.map((product) => (
          <CarouselItem
            key={product.id}
            className="basis-4/5 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
          >
            <ProductCard product={product} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2 hidden bg-background/90 shadow-md sm:flex" />
      <CarouselNext className="right-2 hidden bg-background/90 shadow-md sm:flex" />
    </Carousel>
  );
}
