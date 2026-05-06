import { Fragment, useMemo } from "react";
import { cn } from "../../utils";

export interface PermissionItem {
  key: string;
  label: string;
  description?: string;
}

export interface PermissionGroup {
  key: string;
  label: string;
  permissions: PermissionItem[];
}

export interface RolePermissionValue {
  roleKey: string;
  permissionKey: string;
  allowed: boolean;
}

export interface PermissionMatrixRole {
  key: string;
  label: string;
}

export interface PermissionMatrixProps {
  groups: PermissionGroup[];
  roles: PermissionMatrixRole[];
  values: RolePermissionValue[];
  mode?: "editable" | "readonly";
  onChange?: (next: RolePermissionValue[]) => void;
  className?: string;
}

const toKey = (roleKey: string, permissionKey: string) => `${roleKey}::${permissionKey}`;

export const PermissionMatrix = ({
  groups,
  roles,
  values,
  mode = "editable",
  onChange,
  className
}: PermissionMatrixProps) => {
  const map = useMemo(() => {
    const next = new Map<string, boolean>();
    values.forEach((entry) => next.set(toKey(entry.roleKey, entry.permissionKey), entry.allowed));
    return next;
  }, [values]);

  const isReadonly = mode === "readonly";

  const getChecked = (roleKey: string, permissionKey: string) =>
    Boolean(map.get(toKey(roleKey, permissionKey)));

  const updateCell = (roleKey: string, permissionKey: string, allowed: boolean) => {
    if (!onChange || isReadonly) return;
    const next = [...values];
    const index = next.findIndex(
      (entry) => entry.roleKey === roleKey && entry.permissionKey === permissionKey
    );
    if (index >= 0) {
      next[index] = { ...next[index], allowed };
    } else {
      next.push({ roleKey, permissionKey, allowed });
    }
    onChange(next);
  };

  const updateGroupForRole = (
    roleKey: string,
    group: PermissionGroup,
    allowed: boolean
  ) => {
    if (!onChange || isReadonly) return;
    const next = [...values];
    group.permissions.forEach((permission) => {
      const index = next.findIndex(
        (entry) =>
          entry.roleKey === roleKey && entry.permissionKey === permission.key
      );
      if (index >= 0) {
        next[index] = { ...next[index], allowed };
      } else {
        next.push({ roleKey, permissionKey: permission.key, allowed });
      }
    });
    onChange(next);
  };

  return (
    <div className={cn("overflow-x-auto rounded-lg border border-border bg-card", className)}>
      <table className="min-w-[780px] w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="px-3 py-2 text-left">Permission</th>
            {roles.map((role) => (
              <th key={role.key} className="px-3 py-2 text-left font-semibold">
                {role.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <Fragment key={group.key}>
              <tr className="border-b border-border bg-background/60">
                <td className="px-3 py-2 font-semibold">{group.label}</td>
                {roles.map((role) => {
                  const groupValues = group.permissions.map((permission) =>
                    getChecked(role.key, permission.key)
                  );
                  const allChecked = groupValues.every(Boolean);
                  return (
                    <td key={`${group.key}-${role.key}`} className="px-3 py-2">
                      <label className="inline-flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={allChecked}
                          onChange={(event) =>
                            updateGroupForRole(role.key, group, event.target.checked)
                          }
                          disabled={isReadonly}
                        />
                        <span className="text-xs text-foreground/70">All</span>
                      </label>
                    </td>
                  );
                })}
              </tr>
              {group.permissions.map((permission) => (
                <tr key={permission.key} className="border-b border-border/70">
                  <td className="px-3 py-2">
                    <div>
                      <p>{permission.label}</p>
                      {permission.description ? (
                        <p className="text-xs text-foreground/65">{permission.description}</p>
                      ) : null}
                    </div>
                  </td>
                  {roles.map((role) => (
                    <td key={`${permission.key}-${role.key}`} className="px-3 py-2">
                      <input
                        type="checkbox"
                        aria-label={`${role.label} ${permission.label}`}
                        checked={getChecked(role.key, permission.key)}
                        onChange={(event) =>
                          updateCell(role.key, permission.key, event.target.checked)
                        }
                        disabled={isReadonly}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};
