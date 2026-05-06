import type { Meta, StoryObj } from "@storybook/react";
import { createColumnHelper } from "@tanstack/react-table";
import { DataTable } from "./DataTable";
import type { DataTableBulkAction, DataTableProps } from "./types";

interface OrderRow {
  id: string;
  customer: string;
  status: string;
  total: string;
}

const column = createColumnHelper<OrderRow>();

const columns = [
  column.accessor("id", { header: "Order ID", cell: (ctx) => ctx.getValue() }),
  column.accessor("customer", { header: "Customer", cell: (ctx) => ctx.getValue() }),
  column.accessor("status", { header: "Status", cell: (ctx) => ctx.getValue() }),
  column.accessor("total", { header: "Total", cell: (ctx) => ctx.getValue() })
];

const data: OrderRow[] = [
  { id: "1001", customer: "Aria Shaw", status: "Pending", total: "$249.00" },
  { id: "1002", customer: "Noah Diaz", status: "Paid", total: "$129.00" },
  { id: "1003", customer: "Maya Chen", status: "Fulfilled", total: "$399.00" }
];

const bulkActions: DataTableBulkAction<OrderRow>[] = [
  { id: "archive", label: "Archive", onClick: () => undefined },
  { id: "export", label: "Export", onClick: () => undefined }
];

const OrderDataTable = (props: DataTableProps<OrderRow>) => <DataTable<OrderRow> {...props} />;

const meta: Meta<typeof OrderDataTable> = {
  title: "Enterprise/DataTable",
  component: OrderDataTable,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof OrderDataTable>;

export const Basic: Story = {
  args: {
    columns,
    data,
    bulkActions
  }
};

export const Loading: Story = {
  args: {
    columns,
    data: [],
    fetchState: { loading: true }
  }
};

export const Empty: Story = {
  args: {
    columns,
    data: [],
    emptyMessage: "No orders available for this filter."
  }
};
