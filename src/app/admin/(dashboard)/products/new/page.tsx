import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">New Product</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Add a product to the catalog — it appears on the storefront
        immediately.
      </p>
      <div className="mt-6">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}
