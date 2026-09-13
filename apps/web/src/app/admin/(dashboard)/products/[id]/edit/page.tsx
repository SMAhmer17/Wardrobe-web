"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ProductForm } from "@/components/admin/product-form";
import { ProductReviewsPanel } from "@/components/admin/product-reviews-panel";
import { useProductById } from "@/lib/product-store";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const product = useProductById(params.id);

  if (!product) {
    return (
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Product not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          It may have been deleted.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/admin/products">Back to Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Edit Product</h1>
      <p className="mt-1 text-sm text-muted-foreground">{product.name}</p>
      <div className="mt-6">
        <ProductForm mode="edit" product={product} />
      </div>
      <ProductReviewsPanel productId={product.id} />
    </div>
  );
}
