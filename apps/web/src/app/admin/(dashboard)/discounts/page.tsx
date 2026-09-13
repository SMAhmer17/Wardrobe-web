"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useProducts, useProductStore } from "@/lib/product-store";
import { formatPKR } from "@/lib/mock-products";

export default function AdminDiscountsPage() {
  const products = useProducts();
  const updateProduct = useProductStore((state) => state.updateProduct);

  const onSale = products.filter((p) => p.tags.includes("sale"));
  const eligible = products.filter((p) => !p.tags.includes("sale"));

  const [productId, setProductId] = React.useState<string>("");
  const [compareAtPrice, setCompareAtPrice] = React.useState("");

  async function handleApply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const product = products.find((p) => p.id === productId);
    if (!product) {
      toast.error("Choose a product first.");
      return;
    }
    const original = Number(compareAtPrice);
    if (!original || original <= product.price) {
      toast.error("Original price must be higher than the current price.");
      return;
    }
    try {
      await updateProduct(product.id, {
        compareAtPrice: original,
        tags: product.tags.includes("sale")
          ? product.tags
          : [...product.tags, "sale"],
      });
      toast.success(`${product.name} is now on sale.`);
      setProductId("");
      setCompareAtPrice("");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not apply discount."
      );
    }
  }

  async function handleRemove(id: string, name: string) {
    try {
      await updateProduct(id, {
        compareAtPrice: undefined,
        tags: products.find((p) => p.id === id)?.tags.filter((t) => t !== "sale"),
      });
      toast.success(`Sale removed from ${name}.`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not remove sale."
      );
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Discounts</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Put products on sale. Pricing updates on the storefront immediately.
      </p>

      <Card className="mt-6">
        <CardHeader>
          <h2 className="font-semibold">Put a Product on Sale</h2>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleApply}
            className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end"
          >
            <div className="space-y-2">
              <Label htmlFor="product">Product</Label>
              <Select value={productId} onValueChange={setProductId}>
                <SelectTrigger id="product" className="w-full">
                  <SelectValue placeholder="Choose a product" />
                </SelectTrigger>
                <SelectContent>
                  {eligible.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name} ({formatPKR(p.price)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="original">Original Price (PKR)</Label>
              <Input
                id="original"
                type="number"
                min={0}
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                className="sm:w-40"
              />
            </div>
            <Button type="submit">
              <Tag className="size-4" />
              Apply Discount
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="mt-8">
        <h2 className="font-semibold">Currently on Sale</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border/60">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Original</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {onSale.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
                    No products on sale right now.
                  </TableCell>
                </TableRow>
              ) : (
                onSale.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="font-medium hover:underline"
                      >
                        {product.name}
                      </Link>
                    </TableCell>
                    <TableCell className="font-medium text-primary">
                      {formatPKR(product.price)}
                    </TableCell>
                    <TableCell className="text-muted-foreground line-through">
                      {product.compareAtPrice ? formatPKR(product.compareAtPrice) : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemove(product.id, product.name)}
                      >
                        Remove Sale
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
