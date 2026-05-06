import * as Dialog from "@radix-ui/react-dialog";
import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "../utils";

export interface DetailDrawerProps extends PropsWithChildren {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  side?: "left" | "right";
  className?: string;
}

export const DetailDrawer = ({
  open,
  onOpenChange,
  title,
  description,
  side = "right",
  children,
  className
}: DetailDrawerProps) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40" />
        <Dialog.Content
          className={cn(
            "fixed bottom-0 top-0 z-50 w-full max-w-xl border-border bg-card p-5 shadow-xl outline-none",
            side === "right" ? "right-0 border-l" : "left-0 border-r",
            className
          )}
        >
          <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
          {description ? (
            <Dialog.Description className="mt-1 text-sm text-foreground/70">
              {description}
            </Dialog.Description>
          ) : null}
          <div className="mt-4">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
