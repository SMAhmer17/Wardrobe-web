"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { STYLES, STYLE_LABELS } from "@/lib/mock-products";
import { cn } from "@/lib/utils";

export function StyleFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeStyle = searchParams.get("style");

  function setStyle(style: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (style) {
      params.set("style", style);
    } else {
      params.delete("style");
    }
    params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => setStyle(null)}
        className={cn(
          "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
          !activeStyle
            ? "gradient-brand text-white"
            : "bg-secondary text-foreground/70 hover:text-foreground"
        )}
      >
        All
      </button>
      {STYLES.map((style) => (
        <button
          key={style}
          type="button"
          onClick={() => setStyle(style)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            activeStyle === style
              ? "gradient-brand text-white"
              : "bg-secondary text-foreground/70 hover:text-foreground"
          )}
        >
          {STYLE_LABELS[style]}
        </button>
      ))}
    </div>
  );
}
