import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const GRADIENTS = {
  brand: "gradient-brand",
  warm: "gradient-warm",
  violet: "gradient-violet",
  cool: "gradient-cool",
} as const;

export function StatCard({
  label,
  value,
  icon: Icon,
  gradient = "brand",
  href,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  gradient?: keyof typeof GRADIENTS;
  href?: string;
}) {
  const card = (
    <Card
      className={cn(href && "transition-colors hover:bg-secondary/50")}
    >
      <CardContent className="flex items-center gap-4">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full text-white",
            GRADIENTS[gradient]
          )}
        >
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-xl font-bold tracking-tight">{value}</p>
        </div>
      </CardContent>
    </Card>
  );

  return href ? (
    <Link href={href} aria-label={label}>
      {card}
    </Link>
  ) : (
    card
  );
}
