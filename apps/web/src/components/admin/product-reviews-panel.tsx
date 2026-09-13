"use client";

import * as React from "react";
import { Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useReviewsForProduct, useReviewStore } from "@/lib/review-store";

export function ProductReviewsPanel({ productId }: { productId: string }) {
  const reviews = useReviewsForProduct(productId);

  React.useEffect(() => {
    useReviewStore.getState().fetchForProduct(productId);
  }, [productId]);

  async function handleDelete(id: string) {
    try {
      await useReviewStore.getState().deleteReview(id, productId);
      toast.success("Review deleted.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not delete review."
      );
    }
  }

  async function handleToggleFeatured(id: string, featured: boolean) {
    try {
      await useReviewStore.getState().setFeatured(id, productId, !featured);
      toast.success(
        !featured ? "Featured on homepage." : "Removed from homepage."
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update review."
      );
    }
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <h2 className="font-semibold">
          Reviews ({reviews.length})
        </h2>
        <p className="text-sm text-muted-foreground">
          Star a review to feature it on the homepage.
        </p>
      </CardHeader>
      <CardContent>
        {reviews.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">
            No reviews for this product yet.
          </p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex items-start justify-between gap-4 border-b border-border/60 pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < review.rating
                            ? "size-3.5 fill-primary text-primary"
                            : "size-3.5 text-border"
                        }
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {review.body}
                  </p>
                  <p className="mt-1 text-xs font-medium">
                    {review.authorName}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={
                      review.featured
                        ? "Remove from homepage"
                        : "Feature on homepage"
                    }
                    className={cn(
                      "text-muted-foreground hover:text-primary",
                      review.featured && "text-primary"
                    )}
                    onClick={() =>
                      handleToggleFeatured(review.id, review.featured)
                    }
                  >
                    <Star
                      className={cn("size-4", review.featured && "fill-primary")}
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Delete review"
                    className="text-muted-foreground hover:text-primary"
                    onClick={() => handleDelete(review.id)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
