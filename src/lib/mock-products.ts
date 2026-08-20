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
  stock: number;
};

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

export const PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "floral-wrap-dress",
    name: "Floral Wrap Dress",
    price: 5499,
    category: "women",
    tags: ["new-arrivals", "festive"],
    styles: ["casual"],
    description:
      "A lightweight wrap dress in a soft floral print, cut for an easy, flattering fit. Finished with a self-tie waist and a flowing midi hem.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Blush", hex: "#e8b4bc" },
      { name: "Sage", hex: "#a3b18a" },
    ],
    images: [],
    stock: 24,
  },
  {
    id: "3",
    slug: "pleated-midi-skirt",
    name: "Pleated Midi Skirt",
    price: 3799,
    category: "women",
    tags: ["best-seller"],
    styles: ["casual", "formal"],
    description:
      "A fluid pleated midi skirt with a comfortable elastic waistband — dresses up or down with equal ease.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#3f3f3f" },
      { name: "Cream", hex: "#f2ead9" },
    ],
    images: [],
    stock: 18,
  },
  {
    id: "4",
    slug: "embroidered-kurti",
    name: "Embroidered Kurti",
    price: 4199,
    compareAtPrice: 5499,
    category: "women",
    tags: ["sale", "festive"],
    styles: ["formal", "exclusive"],
    description:
      "A hand-embroidered kurti in breathable cotton, detailed with traditional thread work along the neckline and cuffs.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [],
    stock: 9,
  },
  {
    id: "6",
    slug: "chiffon-scarf-dress",
    name: "Chiffon Scarf Dress",
    price: 4999,
    category: "women",
    tags: ["new-arrivals"],
    styles: ["semi-formal", "party"],
    description:
      "A flowing chiffon dress with a soft scarf neckline, fully lined for comfort. Effortless movement, day to evening.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Dusty Rose", hex: "#c99b9b" }],
    images: [],
    stock: 11,
  },
  {
    id: "7",
    slug: "cotton-co-ord-set",
    name: "Cotton Co-ord Set",
    price: 5999,
    category: "women",
    tags: ["new-arrivals", "best-seller"],
    styles: ["casual"],
    description:
      "A matching top and trouser set in breathable cotton — a relaxed silhouette that pairs perfectly on its own.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [],
    stock: 30,
  },
  {
    id: "9",
    slug: "relaxed-linen-shirt",
    name: "Relaxed Linen Shirt",
    price: 3599,
    compareAtPrice: 4599,
    category: "women",
    tags: ["sale", "best-seller"],
    styles: ["casual"],
    description:
      "A breathable linen-blend shirt with a relaxed fit and dropped shoulder — a warm-weather wardrobe staple.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#f7f7f5" },
      { name: "Sky", hex: "#a9c1d9" },
    ],
    images: [],
    stock: 13,
  },
  {
    id: "11",
    slug: "satin-slip-dress",
    name: "Satin Slip Dress",
    price: 5799,
    category: "women",
    tags: ["new-arrivals"],
    styles: ["party", "exclusive"],
    description:
      "A bias-cut satin slip dress with adjustable straps — a quiet-luxury staple for evenings out.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#e6d3b3" },
      { name: "Black", hex: "#232323" },
    ],
    images: [],
    stock: 8,
  },
  {
    id: "13",
    slug: "quilted-mini-purse",
    name: "Quilted Mini Purse",
    price: 3299,
    category: "accessories",
    accessoryType: "purses",
    tags: ["new-arrivals"],
    styles: [],
    description:
      "A compact quilted purse with a detachable chain strap — fits the essentials without the bulk.",
    sizes: [],
    colors: [
      { name: "Blush", hex: "#e8b4bc" },
      { name: "Black", hex: "#232323" },
    ],
    images: [],
    stock: 20,
  },
  {
    id: "14",
    slug: "structured-tote-bag",
    name: "Structured Tote Bag",
    price: 4799,
    category: "accessories",
    accessoryType: "purses",
    tags: [],
    styles: [],
    description:
      "A roomy structured tote in soft faux leather — everyday-ready with an internal zip pocket.",
    sizes: [],
    colors: [{ name: "Tan", hex: "#c9a878" }],
    images: [],
    stock: 14,
  },
  {
    id: "15",
    slug: "rose-gold-mesh-watch",
    name: "Rose Gold Mesh Watch",
    price: 5499,
    category: "accessories",
    accessoryType: "watches",
    tags: ["best-seller"],
    styles: [],
    description:
      "A slim mesh-strap watch with a rose gold case — dresses up or down effortlessly.",
    sizes: [],
    images: [],
    stock: 16,
  },
  {
    id: "16",
    slug: "minimalist-leather-watch",
    name: "Minimalist Leather Watch",
    price: 4299,
    compareAtPrice: 5299,
    category: "accessories",
    accessoryType: "watches",
    tags: ["sale"],
    styles: [],
    description:
      "A clean-faced watch on a soft leather strap — a quiet everyday staple.",
    sizes: [],
    colors: [
      { name: "Tan", hex: "#c9a878" },
      { name: "Black", hex: "#232323" },
    ],
    images: [],
    stock: 11,
  },
  {
    id: "17",
    slug: "layered-pearl-necklace",
    name: "Layered Pearl Necklace",
    price: 2599,
    category: "accessories",
    accessoryType: "jewelry",
    tags: ["new-arrivals"],
    styles: [],
    description:
      "A delicate layered necklace with freshwater-style pearls — an easy finishing touch.",
    sizes: [],
    images: [],
    stock: 25,
  },
  {
    id: "18",
    slug: "gold-hoop-earrings",
    name: "Gold Hoop Earrings",
    price: 1899,
    category: "accessories",
    accessoryType: "jewelry",
    tags: ["best-seller"],
    styles: [],
    description:
      "Lightweight gold-tone hoops that go with everything, from daywear to evening.",
    sizes: [],
    images: [],
    stock: 30,
  },
];

export function getAllProducts() {
  return PRODUCTS;
}

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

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

export function getProductsByCategorySlug(slug: CategorySlug) {
  return filterProductsByCategory(PRODUCTS, slug);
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
