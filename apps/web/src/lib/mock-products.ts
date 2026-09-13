export type ProductCategory = "women" | "accessories";
export type ProductTag = "new-arrivals" | "sale" | "best-seller" | "festive";
export type ProductStyle = "casual" | "formal" | "party" | "semi-formal" | "exclusive";
export type AccessoryType = "purses" | "watches" | "jewelry";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  category: ProductCategory;
  accessoryType?: AccessoryType;
  tags: ProductTag[];
  styles: ProductStyle[];
  description: string;
  sizes: string[];
  colors?: { name: string; hex: string }[];
  images: string[];
  /** Stock per size, e.g. {"S": 4, "M": 0}. Sizeless products use a single "default" key. */
  stock: Record<string, number>;
};

export function totalStock(product: Pick<Product, "stock">) {
  return Object.values(product.stock).reduce((sum, n) => sum + n, 0);
}

export const SIZE_PRESETS: Record<ProductCategory, string[]> = {
  women: ["XS", "S", "M", "L", "XL", "XXL"],
  accessories: ["One Size"],
};

export const ACCESSORY_TYPES: AccessoryType[] = ["purses", "watches", "jewelry"];

export const ACCESSORY_TYPE_LABELS: Record<AccessoryType, string> = {
  purses: "Purses",
  watches: "Watches",
  jewelry: "Jewelry",
};

export const STYLES: ProductStyle[] = ["casual", "formal", "party", "semi-formal", "exclusive"];

export const STYLE_LABELS: Record<ProductStyle, string> = {
  casual: "Casual Wear",
  formal: "Formal Wear",
  party: "Party Wear",
  "semi-formal": "Semi Formal",
  exclusive: "Exclusive",
};

const CATEGORY_SLUGS = [
  "accessories",
  "sale",
  "new-arrivals",
  "best-sellers",
  "festive",
  "casual",
  "formal",
  "party",
  "semi-formal",
  "exclusive",
] as const;
export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

const STYLE_SLUGS = new Set<string>(STYLES);

export function isCategorySlug(slug: string): slug is CategorySlug {
  return (CATEGORY_SLUGS as readonly string[]).includes(slug);
}

export function isStyleSlug(slug: CategorySlug): slug is ProductStyle {
  return STYLE_SLUGS.has(slug);
}

export function filterProductsByCategory(
  products: Product[],
  slug: CategorySlug
) {
  if (isStyleSlug(slug)) {
    return products.filter((p) => p.styles.includes(slug));
  }
  switch (slug) {
    case "accessories":
      return products.filter((p) => p.category === "accessories");
    case "sale":
      return products.filter((p) => p.tags.includes("sale"));
    case "new-arrivals":
      return products.filter((p) => p.tags.includes("new-arrivals"));
    case "best-sellers":
      return products.filter((p) => p.tags.includes("best-seller"));
    case "festive":
      return products.filter((p) => p.tags.includes("festive"));
  }
}

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  accessories: "Accessories",
  sale: "Sale",
  "new-arrivals": "New Arrivals",
  "best-sellers": "Best Sellers",
  festive: "Festive Edit",
  casual: STYLE_LABELS.casual,
  formal: STYLE_LABELS.formal,
  party: STYLE_LABELS.party,
  "semi-formal": STYLE_LABELS["semi-formal"],
  exclusive: STYLE_LABELS.exclusive,
};

export function formatPKR(amount: number) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}
