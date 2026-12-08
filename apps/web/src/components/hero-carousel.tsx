"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { useBanners } from "@/lib/banner-store";

export function HeroCarousel() {
  const slides = useBanners();
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [autoplayPlugin] = React.useState(() =>
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  React.useEffect(() => {
    if (!api) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial sync of active dot on mount
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  if (slides.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-secondary">
      <Carousel setApi={setApi} opts={{ loop: true }} plugins={[autoplayPlugin]}>
        <CarouselContent>
          {slides.map((slide) =>
            slide.image ? (
              <CarouselItem key={slide.id}>
                <Link
                  href={slide.href}
                  className="block h-[28rem] w-full sm:h-[32rem] lg:h-[36rem]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- data URL from local upload, not optimizable by next/image */}
                  <img
                    src={slide.image}
                    alt={slide.heading || slide.badge || "Banner"}
                    className="size-full object-cover"
                  />
                </Link>
              </CarouselItem>
            ) : (
              <CarouselItem key={slide.id}>
                <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    <Badge className="gradient-warm border-0 text-white">
                      {slide.badge}
                    </Badge>
                  </motion.div>
                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                    className="max-w-2xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
                  >
                    {slide.heading}{" "}
                    <span className="text-primary">{slide.highlight}</span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                    className="max-w-md text-lg text-muted-foreground"
                  >
                    {slide.body}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                  >
                    <Button
                      size="lg"
                      className="gradient-brand gradient-brand-hover rounded-full border-0 px-8 text-white shadow-lg shadow-primary/25 transition-colors"
                      asChild
                    >
                      <Link href={slide.href}>{slide.cta}</Link>
                    </Button>
                  </motion.div>
                </div>
              </CarouselItem>
            )
          )}
        </CarouselContent>
        <CarouselPrevious className="left-4 bg-background/80 shadow-md sm:left-6" />
        <CarouselNext className="right-4 bg-background/80 shadow-md sm:right-6" />
      </Carousel>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all",
              current === i ? "gradient-brand w-6" : "w-2 bg-foreground/20"
            )}
          />
        ))}
      </div>
    </section>
  );
}
