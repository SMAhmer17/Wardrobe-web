import Link from "next/link";
import { placeholderImage } from "@/lib/placeholder-image";

const CATEGORIES = [
  { label: "New Arrivals", href: "/category/new-arrivals", seed: "cat-new-arrivals" },
  { label: "Casual Wear", href: "/category/casual", seed: "cat-casual" },
  { label: "Party Wear", href: "/category/party", seed: "cat-party" },
  { label: "Festive Edit", href: "/category/festive", seed: "cat-festive" },
  { label: "Accessories", href: "/category/accessories", seed: "cat-accessories" },
  { label: "Sale", href: "/category/sale", seed: "cat-sale" },
] as const;

export function CategoryCircles() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="flex gap-6 overflow-x-auto py-2 sm:justify-center sm:gap-10">
        {CATEGORIES.map((category) => (
          <Link
            key={category.href}
            href={category.href}
            className="group flex shrink-0 flex-col items-center gap-3"
          >
            <span className="size-24 overflow-hidden rounded-full shadow-md ring-2 ring-transparent transition-all group-hover:ring-primary sm:size-28">
              {/* eslint-disable-next-line @next/next/no-img-element -- generated placeholder, not optimizable by next/image */}
              <img
                src={placeholderImage(category.seed)}
                alt=""
                className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </span>
            <span className="text-sm font-medium">{category.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
