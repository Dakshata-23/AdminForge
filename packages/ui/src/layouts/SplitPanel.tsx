import type { ReactNode } from "react";
import { cn } from "../utils";

export interface SplitPanelProps {
  primary: ReactNode;
  secondary: ReactNode;
  secondaryWidth?: string;
  className?: string;
}

export const SplitPanel = ({
  primary,
  secondary,
  secondaryWidth = "360px",
  className
}: SplitPanelProps) => (
  <div className={cn("grid grid-cols-1 gap-4 xl:gap-6 xl:grid-cols-[1fr_auto]", className)}>
    <section>{primary}</section>
    <aside style={{ width: secondaryWidth }}>{secondary}</aside>
  </div>
);
