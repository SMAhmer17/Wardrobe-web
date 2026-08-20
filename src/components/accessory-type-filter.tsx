"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ACCESSORY_TYPES, ACCESSORY_TYPE_LABELS } from "@/lib/mock-products";
import { cn } from "@/lib/utils";

export function AccessoryTypeFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type");

  function setType(type: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (type) {
      params.set("type", type);
    } else {
      params.delete("type");
    }
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => setType(null)}
        className={cn(
          "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
          !activeType
            ? "gradient-brand text-white"
            : "bg-secondary text-foreground/70 hover:text-foreground"
        )}
      >
        All
      </button>
      {ACCESSORY_TYPES.map((type) => (
        <button
          key={type}
          type="button"
          onClick={() => setType(type)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            activeType === type
              ? "gradient-brand text-white"
              : "bg-secondary text-foreground/70 hover:text-foreground"
          )}
        >
          {ACCESSORY_TYPE_LABELS[type]}
        </button>
      ))}
    </div>
  );
}
