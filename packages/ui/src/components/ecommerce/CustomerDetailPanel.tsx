import type { ReactNode } from "react";
import { cn } from "../../utils";

export interface CustomerDetailField {
  label: string;
  value: ReactNode;
}

export interface CustomerDetailPanelProps {
  title?: string;
  fields: CustomerDetailField[];
  actions?: ReactNode;
  className?: string;
}

export const CustomerDetailPanel = ({
  title = "Customer Details",
  fields,
  actions,
  className
}: CustomerDetailPanelProps) => (
  <section className={cn("rounded-lg border border-border bg-card p-4", className)}>
    <div className="mb-3 flex items-center justify-between gap-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      {actions}
    </div>
    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field.label}>
          <dt className="text-xs text-foreground/70">{field.label}</dt>
          <dd className="text-sm">{field.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);
