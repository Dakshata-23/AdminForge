import type { ReactNode } from "react";
import { formatDateTime } from "../../utils";
import { cn } from "../../utils";

export interface ActivityAttachment {
  id: string;
  name: string;
  href?: string;
}

export interface ActivityItem {
  id: string;
  actor: string;
  type: "comment" | "system" | "audit";
  message: string;
  timestamp: string | Date;
  attachments?: ActivityAttachment[];
  replies?: ActivityItem[];
  meta?: ReactNode;
}

export interface ActivityFeedProps {
  items: ActivityItem[];
  className?: string;
}

export const ActivityFeed = ({ items, className }: ActivityFeedProps) => (
  <ol className={cn("space-y-4 rounded-lg border border-border bg-card p-4", className)}>
    {items.map((item) => (
      <li key={item.id} className="border-b border-border/60 pb-4 last:border-b-0 last:pb-0">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">{item.actor}</p>
          <time className="text-xs text-foreground/70">{formatDateTime(item.timestamp)}</time>
        </div>
        <p className="mt-1 text-sm">{item.message}</p>

        {item.attachments?.length ? (
          <ul className="mt-2 flex flex-wrap gap-2">
            {item.attachments.map((attachment) => (
              <li key={attachment.id}>
                <a
                  href={attachment.href}
                  className="inline-flex rounded-md border border-border px-2 py-1 text-xs"
                >
                  {attachment.name}
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        {item.replies?.length ? (
          <ol className="mt-3 space-y-2 border-l border-border pl-3">
            {item.replies.map((reply) => (
              <li key={reply.id}>
                <p className="text-xs font-medium">{reply.actor}</p>
                <p className="text-sm">{reply.message}</p>
              </li>
            ))}
          </ol>
        ) : null}

        {item.meta ? <div className="mt-2">{item.meta}</div> : null}
      </li>
    ))}
  </ol>
);
