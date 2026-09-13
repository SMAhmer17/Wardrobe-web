"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ImageUpload } from "@/components/admin/image-upload";
import { useProductStore } from "@/lib/product-store";
import { slugify } from "@/lib/utils";
import {
  ACCESSORY_TYPES,
  ACCESSORY_TYPE_LABELS,
  SIZE_PRESETS,
  STYLES,
  STYLE_LABELS,
  type Product,
  type ProductCategory,
  type AccessoryType,
  type ProductStyle,
} from "@/lib/mock-products";

export function ProductForm({
  mode,
  product,
}: {
  mode: "create" | "edit";
  product?: Product;
}) {
  const router = useRouter();
  const addProduct = useProductStore((state) => state.addProduct);
  const updateProduct = useProductStore((state) => state.updateProduct);

  const [name, setName] = React.useState(product?.name ?? "");
  const [slug, setSlug] = React.useState(product?.slug ?? "");
  const [slugEdited, setSlugEdited] = React.useState(mode === "edit");
  const [category, setCategory] = React.useState<ProductCategory>(
    product?.category ?? "women"
  );
  const [accessoryType, setAccessoryType] = React.useState<
    AccessoryType | ""
  >(product?.accessoryType ?? "");
  const [onSale, setOnSale] = React.useState(
    product?.tags.includes("sale") ?? false
  );
  const [newArrival, setNewArrival] = React.useState(
    product?.tags.includes("new-arrivals") ?? false
  );
  const [bestSeller, setBestSeller] = React.useState(
    product?.tags.includes("best-seller") ?? false
  );
  const [images, setImages] = React.useState<string[]>(product?.images ?? []);
  const [sizes, setSizes] = React.useState<string[]>(product?.sizes ?? []);
  const [styles, setStyles] = React.useState<string[]>(product?.styles ?? []);
  const [stock, setStock] = React.useState<Record<string, number>>(
    product?.stock ?? {}
  );
  const [festive, setFestive] = React.useState(
    product?.tags.includes("festive") ?? false
  );
  const [submitting, setSubmitting] = React.useState(false);

  function handleStockChange(key: string, raw: string) {
    const value = raw === "" ? 0 : Math.max(0, Math.floor(Number(raw)));
    setStock((prev) => ({ ...prev, [key]: Number.isNaN(value) ? 0 : value }));
  }

  function handleNameChange(value: string) {
    setName(value);
    if (!slugEdited) setSlug(slugify(value));
  }

  function validate({
    trimmedName,
    price,
    compareAtPrice,
    description,
  }: {
    trimmedName: string;
    price: number;
    compareAtPrice: number | undefined;
    description: string;
  }) {
    if (!trimmedName) return "Product name is required.";
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      return "Slug can only contain lowercase letters, numbers, and hyphens (e.g. floral-wrap-dress).";
    }
    if (!Number.isFinite(price) || price <= 0) {
      return "Price must be a number greater than 0.";
    }
    if (onSale && (compareAtPrice === undefined || compareAtPrice <= price)) {
      return "Original price must be greater than the sale price.";
    }
    if (category === "accessories" && !accessoryType) {
      return "Choose an accessory type.";
    }
    if (images.length === 0) return "Add at least one image.";
    if (!description.trim()) return "Description is required.";
    return null;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const trimmedName = name.trim();
    const price = Number(formData.get("price") ?? 0);
    const compareAtPriceRaw = formData.get("compareAtPrice");
    const compareAtPrice =
      onSale && compareAtPriceRaw ? Number(compareAtPriceRaw) : undefined;
    const description = String(formData.get("description") ?? "");

    const error = validate({ trimmedName, price, compareAtPrice, description });
    if (error) {
      toast.error(error);
      return;
    }

    setSubmitting(true);

    const tags: Product["tags"] = [
      ...(newArrival ? (["new-arrivals"] as const) : []),
      ...(onSale ? (["sale"] as const) : []),
      ...(bestSeller ? (["best-seller"] as const) : []),
      ...(festive ? (["festive"] as const) : []),
    ];

    const accessoryTypeValue =
      category === "accessories" && accessoryType ? accessoryType : undefined;

    try {
      if (mode === "create") {
        await addProduct({
          slug,
          name: trimmedName,
          price,
          compareAtPrice,
          category,
          accessoryType: accessoryTypeValue,
          tags,
          styles: styles as ProductStyle[],
          description,
          sizes,
          images,
          stock,
        });
        toast.success(`${trimmedName} created.`);
      } else if (product) {
        await updateProduct(product.id, {
          slug,
          name: trimmedName,
          price,
          compareAtPrice,
          category,
          accessoryType: accessoryTypeValue,
          tags,
          styles: styles as ProductStyle[],
          description,
          sizes,
          images,
          stock,
        });
        toast.success(`${trimmedName} updated.`);
      }
      router.push("/admin/products");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save product."
      );
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select
            value={category}
            onValueChange={(v) => {
              const next = v as ProductCategory;
              setCategory(next);
              setSizes((prev) =>
                prev.filter((s) => SIZE_PRESETS[next].includes(s))
              );
              if (next !== "women") {
                setStyles([]);
                setFestive(false);
              }
            }}
          >
            <SelectTrigger id="category" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="women">Clothing</SelectItem>
              <SelectItem value="accessories">Accessories</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {category === "accessories" && (
          <div className="space-y-2">
            <Label htmlFor="accessoryType">Accessory Type</Label>
            <Select
              value={accessoryType}
              onValueChange={(v) => setAccessoryType(v as AccessoryType)}
            >
              <SelectTrigger id="accessoryType" className="w-full">
                <SelectValue placeholder="Choose a type" />
              </SelectTrigger>
              <SelectContent>
                {ACCESSORY_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {ACCESSORY_TYPE_LABELS[type]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="price">Price (PKR)</Label>
          <Input
            id="price"
            name="price"
            type="number"
            min={0}
            defaultValue={product?.price}
            required
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label>Images</Label>
          <ImageUpload images={images} onChange={setImages} />
        </div>

        <div className="flex items-center gap-2 sm:col-span-2">
          <Checkbox
            id="onSale"
            checked={onSale}
            onCheckedChange={(v) => setOnSale(v === true)}
          />
          <Label htmlFor="onSale" className="font-normal">
            On sale
          </Label>
        </div>

        {onSale && (
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="compareAtPrice">Original Price (PKR)</Label>
            <Input
              id="compareAtPrice"
              name="compareAtPrice"
              type="number"
              min={0}
              defaultValue={product?.compareAtPrice}
            />
          </div>
        )}

        <div className="flex items-center gap-2 sm:col-span-2">
          <Checkbox
            id="newArrival"
            checked={newArrival}
            onCheckedChange={(v) => setNewArrival(v === true)}
          />
          <Label htmlFor="newArrival" className="font-normal">
            Feature in New Arrivals
          </Label>
        </div>

        <div className="flex items-center gap-2 sm:col-span-2">
          <Checkbox
            id="bestSeller"
            checked={bestSeller}
            onCheckedChange={(v) => setBestSeller(v === true)}
          />
          <Label htmlFor="bestSeller" className="font-normal">
            Mark as Best Seller
          </Label>
        </div>

        {category === "women" && (
          <div className="flex items-center gap-2 sm:col-span-2">
            <Checkbox
              id="festive"
              checked={festive}
              onCheckedChange={(v) => setFestive(v === true)}
            />
            <Label htmlFor="festive" className="font-normal">
              Feature in Festive Edit
            </Label>
          </div>
        )}

        {category === "women" && (
          <div className="space-y-2 sm:col-span-2">
            <Label>Style</Label>
            <ToggleGroup
              type="multiple"
              variant="outline"
              value={styles}
              onValueChange={setStyles}
              className="flex-wrap justify-start"
            >
              {STYLES.map((style) => (
                <ToggleGroupItem key={style} value={style} className="px-3">
                  {STYLE_LABELS[style]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        )}

        <div className="space-y-2 sm:col-span-2">
          <Label>Sizes</Label>
          <ToggleGroup
            type="multiple"
            variant="outline"
            value={sizes}
            onValueChange={setSizes}
            className="flex-wrap justify-start"
          >
            {SIZE_PRESETS[category].map((size) => (
              <ToggleGroupItem key={size} value={size} className="min-w-14">
                {size}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label>Stock</Label>
          {sizes.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {sizes.map((size) => (
                <div key={size} className="space-y-1">
                  <Label htmlFor={`stock-${size}`} className="text-xs font-normal text-muted-foreground">
                    {size}
                  </Label>
                  <Input
                    id={`stock-${size}`}
                    type="number"
                    min={0}
                    step={1}
                    placeholder="0"
                    value={stock[size] || ""}
                    onChange={(e) => handleStockChange(size, e.target.value)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <Input
              type="number"
              min={0}
              step={1}
              placeholder="0"
              value={stock.default || ""}
              onChange={(e) => handleStockChange("default", e.target.value)}
            />
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            rows={8}
            defaultValue={product?.description}
            required
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={submitting}>
          {submitting
            ? "Saving…"
            : mode === "create"
              ? "Create Product"
              : "Save Changes"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
