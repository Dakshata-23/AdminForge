import { WorkflowTimeline, type WorkflowEvent } from "../workflow/WorkflowTimeline";

export interface TrackingTimelineProps {
  events: WorkflowEvent[];
}

export const TrackingTimeline = ({ events }: TrackingTimelineProps) => (
  <WorkflowTimeline events={events} orientation="vertical" />
);
