import type { ReactNode } from "react";
import type { Orientation } from "../../types";
import { cn, formatDateTime } from "../../utils";
import { StatusBadge, type StatusTone } from "../status/StatusBadge";

export interface WorkflowEvent {
  id: string;
  title: string;
  actor?: string;
  status: StatusTone;
  timestamp: string | Date;
  comment?: string;
  meta?: ReactNode;
}

export interface WorkflowTimelineProps {
  events: WorkflowEvent[];
  orientation?: Orientation;
  className?: string;
}

export const WorkflowTimeline = ({
  events,
  orientation = "vertical",
  className
}: WorkflowTimelineProps) => {
  if (orientation === "horizontal") {
    return (
      <div
        className={cn(
          "overflow-x-auto rounded-lg border border-border bg-card p-4",
          className
        )}
      >
        <ol className="mx-auto flex w-full min-w-max max-w-6xl items-start gap-8 px-2 py-1">
          {events.map((event, index) => (
            <li key={event.id} className="relative min-w-64 max-w-80 pr-4">
              <div className="mb-2 flex items-center">
                <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                {index < events.length - 1 ? (
                  <div className="ml-3 h-px min-w-12 flex-1 bg-border" />
                ) : null}
              </div>
              <p className="text-base font-semibold leading-snug">{event.title}</p>
              <p className="mt-1 text-xs text-foreground/65">{formatDateTime(event.timestamp)}</p>
              <div className="mt-2">
                <StatusBadge tone={event.status}>{event.status}</StatusBadge>
              </div>
              {event.comment ? (
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{event.comment}</p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <ol className={cn("space-y-4 rounded-lg border border-border bg-card p-4", className)}>
      {events.map((event) => (
        <li key={event.id} className="flex gap-3">
          <div className="mt-1 h-3 w-3 rounded-full bg-primary" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">{event.title}</p>
              <StatusBadge tone={event.status}>{event.status}</StatusBadge>
            </div>
            <p className="text-xs text-foreground/70">
              {event.actor ? `${event.actor} | ` : ""}
              {formatDateTime(event.timestamp)}
            </p>
            {event.comment ? <p className="mt-1 text-sm">{event.comment}</p> : null}
            {event.meta ? <div className="mt-2">{event.meta}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  );
};
