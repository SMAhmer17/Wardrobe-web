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
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  gradient?: keyof typeof GRADIENTS;
}) {
  return (
    <Card>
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
}
