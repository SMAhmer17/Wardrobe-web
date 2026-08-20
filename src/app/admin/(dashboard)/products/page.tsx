"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, Search, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useProducts, useProductStore } from "@/lib/product-store";
import { formatPKR } from "@/lib/mock-products";

export default function AdminProductsPage() {
  const products = useProducts();
  const deleteProduct = useProductStore((state) => state.deleteProduct);
  const [query, setQuery] = React.useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  function handleDelete(id: string, name: string) {
    deleteProduct(id);
    toast.success(`${name} deleted.`);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? "product" : "products"}{" "}
            in the catalog
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">
            <Plus className="size-4" />
            New Product
          </Link>
        </Button>
      </div>

      <div className="relative mt-6 max-w-sm">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-border/60">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-14"></TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  No products found.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex size-10 items-center justify-center overflow-hidden rounded-md bg-secondary">
                      {product.images[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element -- data URLs from local uploads, not optimizable by next/image
                        <img
                          src={product.images[0]}
                          alt=""
                          className="size-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="size-4 text-muted-foreground" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{product.name}</span>
                      {product.tags.includes("new-arrivals") && (
                        <Badge className="bg-accent text-accent-foreground">New</Badge>
                      )}
                      {product.tags.includes("sale") && (
                        <Badge className="bg-primary text-primary-foreground">Sale</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="capitalize text-muted-foreground">
                    {product.category}
                    {product.accessoryType && ` · ${product.accessoryType}`}
                  </TableCell>
                  <TableCell>
                    {product.compareAtPrice ? (
                      <span className="flex items-center gap-2">
                        <span className="font-medium text-primary">
                          {formatPKR(product.price)}
                        </span>
                        <span className="text-xs text-muted-foreground line-through">
                          {formatPKR(product.compareAtPrice)}
                        </span>
                      </span>
                    ) : (
                      formatPKR(product.price)
                    )}
                  </TableCell>
                  <TableCell>
                    {product.stock > 0 ? (
                      product.stock
                    ) : (
                      <span className="text-primary">Out of stock</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon-sm" aria-label={`Edit ${product.name}`} asChild>
                        <Link href={`/admin/products/${product.id}/edit`}>
                          <Pencil className="size-4" />
                        </Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Delete ${product.name}`}
                            className="text-muted-foreground hover:text-primary"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete {product.name}?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This removes the product from the catalog and
                              the storefront immediately. This can&apos;t be
                              undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(product.id, product.name)}
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
