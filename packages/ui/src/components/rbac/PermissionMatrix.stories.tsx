import type { Meta, StoryObj } from "@storybook/react";
import { PermissionMatrix } from "./PermissionMatrix";

const meta: Meta<typeof PermissionMatrix> = {
  title: "Enterprise/RBAC Permission Matrix",
  component: PermissionMatrix,
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof PermissionMatrix>;

const groups = [
  {
    key: "orders",
    label: "Orders",
    permissions: [
      { key: "orders.read", label: "Read Orders" },
      { key: "orders.edit", label: "Edit Orders" }
    ]
  },
  {
    key: "users",
    label: "Users",
    permissions: [
      { key: "users.read", label: "Read Users" },
      { key: "users.invite", label: "Invite Users" }
    ]
  }
];

const roles = [
  { key: "admin", label: "Admin" },
  { key: "manager", label: "Manager" },
  { key: "support", label: "Support" }
];

const values = [
  { roleKey: "admin", permissionKey: "orders.read", allowed: true },
  { roleKey: "admin", permissionKey: "orders.edit", allowed: true },
  { roleKey: "manager", permissionKey: "orders.read", allowed: true },
  { roleKey: "support", permissionKey: "users.read", allowed: true }
];

export const Editable: Story = {
  args: {
    groups,
    roles,
    values,
    mode: "editable"
  }
};

export const Readonly: Story = {
  args: {
    groups,
    roles,
    values,
    mode: "readonly"
  }
};
