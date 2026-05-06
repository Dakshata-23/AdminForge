import type { ReactNode } from "react";
import { cn } from "../../utils";

export interface KpiCardProps {
  title: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  icon?: ReactNode;
  className?: string;
}

const trendTone: Record<NonNullable<KpiCardProps["trend"]>, string> = {
  up: "text-success",
  down: "text-danger",
  neutral: "text-foreground/70"
};

export const KpiCard = ({
  title,
  value,
  delta,
  trend = "neutral",
  icon,
  className
}: KpiCardProps) => (
  <article className={cn("rounded-lg border border-border bg-card p-4", className)}>
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm text-foreground/75">{title}</p>
        <p className="mt-2 text-2xl font-semibold">{value}</p>
      </div>
      {icon ? <div className="text-foreground/60">{icon}</div> : null}
    </div>
    {delta ? <p className={cn("mt-2 text-sm", trendTone[trend])}>{delta}</p> : null}
  </article>
);
