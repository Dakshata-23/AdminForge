import type { Meta, StoryObj } from "@storybook/react";
import { WorkflowTimeline } from "./WorkflowTimeline";

const meta: Meta<typeof WorkflowTimeline> = {
  title: "Enterprise/Workflow Timeline",
  component: WorkflowTimeline,
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof WorkflowTimeline>;

const events = [
  {
    id: "1",
    title: "Order Created",
    actor: "System",
    status: "info" as const,
    timestamp: new Date().toISOString(),
    comment: "Order created from storefront checkout."
  },
  {
    id: "2",
    title: "Finance Approval",
    actor: "Priya Patel",
    status: "pending" as const,
    timestamp: new Date().toISOString(),
    comment: "Waiting for invoice confirmation."
  },
  {
    id: "3",
    title: "Fulfillment Scheduled",
    actor: "Warehouse Bot",
    status: "success" as const,
    timestamp: new Date().toISOString(),
    comment: "Pickup planned for next dispatch window."
  }
];

export const Vertical: Story = {
  args: {
    events,
    orientation: "vertical"
  }
};

export const Horizontal: Story = {
  args: {
    events,
    orientation: "horizontal"
  }
};
