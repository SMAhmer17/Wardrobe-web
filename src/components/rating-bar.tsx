import { CircleCheck, Star, BadgeCheck } from "lucide-react";
import { RATING, REVIEW_COUNT } from "@/lib/reviews";

export function RatingBar() {
  return (
    <section className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-3 px-4 py-6 text-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <CircleCheck className="size-5 fill-brand-violet text-white" />
          <span className="gradient-brand-text text-xl font-bold">
            {RATING}
          </span>
        </div>

        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-4 fill-brand-violet text-brand-violet"
              style={{
                clipPath:
                  i + 1 > RATING && i < RATING
                    ? `inset(0 ${100 - (RATING - i) * 100}% 0 0)`
                    : undefined,
              }}
            />
          ))}
        </div>

        <span className="hidden text-border sm:inline">|</span>

        <p className="text-sm font-medium text-foreground/80">
          {RATING} out of 5 stars based on {REVIEW_COUNT.toLocaleString()}+
          reviews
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
