"use client";

import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { RATING, REVIEW_COUNT, REVIEWS } from "@/lib/reviews";

export function CustomerReviews() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Let customers speak for us
        </h2>
        <div className="mt-3 flex items-center justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-4 fill-brand-violet text-brand-violet"
            />
          ))}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {RATING} from {REVIEW_COUNT.toLocaleString()}+ reviews
        </p>
      </div>

      <Carousel opts={{ align: "start" }}>
        <CarouselContent>
          {REVIEWS.map((review) => (
            <CarouselItem
              key={review.id}
              className="basis-full sm:basis-1/2 lg:basis-1/3"
            >
              <Card className="h-full">
                <CardContent className="flex h-full flex-col">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-3.5 fill-brand-violet text-brand-violet"
                      />
                    ))}
                  </div>
                  <p className="mt-3 font-medium">{review.title}</p>
                  <p className="mt-1 flex-1 text-sm text-muted-foreground">
                    {review.body}
                  </p>
                  <div className="mt-4 border-t border-border/60 pt-3">
                    <p className="text-sm font-medium">{review.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {review.product}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </section>
  );
}
