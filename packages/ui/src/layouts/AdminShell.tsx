import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "../utils";

export interface AdminShellProps extends PropsWithChildren {
  sidebar: ReactNode;
  topbar?: ReactNode;
  rightPanel?: ReactNode;
  className?: string;
}

export const AdminShell = ({
  children,
  sidebar,
  topbar,
  rightPanel,
  className
}: AdminShellProps) => {
  return (
    <div className={cn("min-h-screen bg-background text-foreground", className)}>
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-border bg-card">{sidebar}</aside>
        <div className="flex min-h-screen flex-col">
          {topbar ? (
            <header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur">
              {topbar}
            </header>
          ) : null}
          <div className="grid flex-1 grid-cols-1 xl:grid-cols-[1fr_360px]">
            <main className="p-4 lg:p-6">{children}</main>
            {rightPanel ? (
              <section className="border-l border-border bg-card">{rightPanel}</section>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
