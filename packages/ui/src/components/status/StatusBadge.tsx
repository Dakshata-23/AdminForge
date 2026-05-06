import type { PropsWithChildren } from "react";
import { cn } from "../../utils";

export type StatusTone =
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "neutral"
  | "pending";

export interface StatusBadgeProps extends PropsWithChildren {
  tone?: StatusTone;
  icon?: string;
  pulse?: boolean;
  className?: string;
}

const toneClasses: Record<StatusTone, string> = {
  success: "bg-success/15 text-success",
  danger: "bg-danger/15 text-danger",
  warning: "bg-warning/15 text-warning",
  info: "bg-info/15 text-info",
  neutral: "bg-muted text-foreground",
  pending: "bg-primary/15 text-primary"
};

export const StatusBadge = ({
  children,
  tone = "neutral",
  icon,
  pulse,
  className
}: StatusBadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
      toneClasses[tone],
      className
    )}
  >
    {icon ? <span aria-hidden>{icon}</span> : null}
    {pulse ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" /> : null}
    {children}
  </span>
);
