"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useReviewsForProduct, useReviewStore } from "@/lib/review-store";
import { Turnstile, type TurnstileHandle } from "@/components/turnstile";

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (rating: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const rating = i + 1;
        return (
          <button
            key={rating}
            type="button"
            aria-label={`${rating} star${rating > 1 ? "s" : ""}`}
            onClick={() => onChange(rating)}
          >
            <Star
              className={
                rating <= value
                  ? "size-6 fill-brand-violet text-brand-violet"
                  : "size-6 text-border"
              }
            />
          </button>
        );
      })}
    </div>
  );
}

export function ProductReviews({ productId }: { productId: string }) {
  const reviews = useReviewsForProduct(productId);
  const [authorName, setAuthorName] = React.useState("");
  const [rating, setRating] = React.useState(0);
  const [body, setBody] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const turnstileRef = React.useRef<TurnstileHandle>(null);

  React.useEffect(() => {
    useReviewStore.getState().fetchForProduct(productId);
  }, [productId]);

  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!authorName.trim() || !body.trim() || rating === 0) {
      toast.error("Please add your name, a rating, and a review.");
      return;
    }
    if (!turnstileToken) {
      toast.error("Please complete the verification check.");
      return;
    }
    setSubmitting(true);
    try {
      await useReviewStore.getState().addReview({
        productId,
        authorName: authorName.trim(),
        rating,
        body: body.trim(),
        turnstileToken,
      });
      toast.success("Thanks for your review!");
      setAuthorName("");
      setRating(0);
      setBody("");
      setTurnstileToken("");
      turnstileRef.current?.reset();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not submit review."
      );
      turnstileRef.current?.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            Customer Reviews
          </h2>
          {reviews.length > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < Math.round(average)
                        ? "size-4 fill-brand-violet text-brand-violet"
                        : "size-4 text-border"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {average.toFixed(1)} out of 5 ({reviews.length}{" "}
                {reviews.length === 1 ? "review" : "reviews"})
              </span>
            </div>
          )}

          <div className="mt-6 space-y-6">
            {reviews.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No reviews yet. Be the first to share your thoughts.
              </p>
            ) : (
              reviews.map((review) => (
                <div key={review.id} className="border-b border-border/60 pb-6">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < review.rating
                            ? "size-3.5 fill-brand-violet text-brand-violet"
                            : "size-3.5 text-border"
                        }
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {review.body}
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    {review.authorName}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Write a Review</h3>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label>Rating</Label>
              <StarPicker value={rating} onChange={setRating} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="review-name">Your Name</Label>
              <Input
                id="review-name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="review-body">Review</Label>
              <Textarea
                id="review-body"
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
              />
            </div>
            <Turnstile ref={turnstileRef} onVerify={setTurnstileToken} />
            <Button type="submit" disabled={submitting}>
              {submitting ? "Submitting…" : "Submit Review"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
