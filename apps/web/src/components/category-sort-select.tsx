"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CategorySortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sort = searchParams.get("sort") ?? "featured";

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <Select value={sort} onValueChange={handleChange}>
      <SelectTrigger className="w-48" size="sm">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          value="featured"
          className="rounded-full data-highlighted:bg-brand-gold/25 data-highlighted:text-foreground"
        >
          Featured
        </SelectItem>
        <SelectItem
          value="price-asc"
          className="rounded-full data-highlighted:bg-brand-gold/25 data-highlighted:text-foreground"
        >
          Price: Low to High
        </SelectItem>
        <SelectItem
          value="price-desc"
          className="rounded-full data-highlighted:bg-brand-gold/25 data-highlighted:text-foreground"
        >
          Price: High to Low
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
