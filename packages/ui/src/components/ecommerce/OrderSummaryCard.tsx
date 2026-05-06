import { StatusBadge, type StatusTone } from "../status/StatusBadge";
import { formatDateTime } from "../../utils";
import { cn } from "../../utils";

export interface OrderSummaryCardProps {
  id: string;
  customerName: string;
  total: string;
  itemCount: number;
  status: StatusTone;
  placedAt: string | Date;
  className?: string;
}

export const OrderSummaryCard = ({
  id,
  customerName,
  total,
  itemCount,
  status,
  placedAt,
  className
}: OrderSummaryCardProps) => (
  <article className={cn("rounded-lg border border-border bg-card p-4", className)}>
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div>
        <p className="text-sm font-semibold">Order #{id}</p>
        <p className="text-sm text-foreground/70">{customerName}</p>
      </div>
      <StatusBadge tone={status}>{status}</StatusBadge>
    </div>
    <div className="mt-3 flex items-end justify-between gap-2">
      <p className="text-xl font-semibold">{total}</p>
      <p className="text-sm text-foreground/70">{itemCount} items</p>
    </div>
    <p className="mt-2 text-xs text-foreground/70">{formatDateTime(placedAt)}</p>
  </article>
);
