"use client";

import * as React from "react";
import { CircleCheck, Star, BadgeCheck } from "lucide-react";
import { useFeaturedReviews, useReviewStore } from "@/lib/review-store";

export function RatingBar() {
  const reviews = useFeaturedReviews();

  React.useEffect(() => {
    useReviewStore.getState().fetchFeatured();
  }, []);

  if (reviews.length === 0) return null;

  const rating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-3 px-4 py-6 text-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <CircleCheck className="size-5 fill-brand-violet text-white" />
          <span className="gradient-brand-text text-xl font-bold">
            {rating.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-4 fill-brand-violet text-brand-violet"
              style={{
                clipPath:
                  i + 1 > rating && i < rating
                    ? `inset(0 ${100 - (rating - i) * 100}% 0 0)`
                    : undefined,
              }}
            />
          ))}
        </div>

        <span className="hidden text-border sm:inline">|</span>

        <p className="text-sm font-medium text-foreground/80">
          {rating.toFixed(1)} out of 5 stars based on {reviews.length}{" "}
          {reviews.length === 1 ? "review" : "reviews"}
        </p>

        <span className="hidden text-border sm:inline">|</span>

        <div className="flex items-center gap-1.5 font-medium text-brand-violet">
          Verified
          <BadgeCheck className="size-5 fill-brand-violet text-white" />
        </div>
      </div>
    </section>
  );
}
