import { useMemo, useState } from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type PaginationState,
  type RowSelectionState,
  type SortingState
} from "@tanstack/react-table";
import type { DataTableProps } from "./types";
import { cn } from "../../utils";

const defaultPagination: PaginationState = { pageIndex: 0, pageSize: 10 };

export const DataTable = <TData,>({
  data,
  columns,
  rowId,
  enableRowSelection = true,
  serverSide = false,
  totalRows,
  pageCount,
  fetchState,
  emptyMessage = "No records found.",
  sorting: controlledSorting,
  onSortingChange,
  pagination: controlledPagination,
  onPaginationChange,
  rowSelection: controlledSelection,
  onRowSelectionChange,
  bulkActions = [],
  enableGlobalFilter = true,
  globalFilter: controlledGlobalFilter,
  onGlobalFilterChange
}: DataTableProps<TData>) => {
  const [uncontrolledSorting, setUncontrolledSorting] = useState<SortingState>([]);
  const [uncontrolledPagination, setUncontrolledPagination] =
    useState<PaginationState>(defaultPagination);
  const [uncontrolledSelection, setUncontrolledSelection] =
    useState<RowSelectionState>({});
  const [uncontrolledGlobalFilter, setUncontrolledGlobalFilter] = useState("");

  const sorting = controlledSorting ?? uncontrolledSorting;
  const pagination = controlledPagination ?? uncontrolledPagination;
  const rowSelection = controlledSelection ?? uncontrolledSelection;
  const globalFilter = controlledGlobalFilter ?? uncontrolledGlobalFilter;

  const tableColumns = useMemo<Array<ColumnDef<TData, unknown>>>(() => {
    if (!enableRowSelection) return columns;

    const selectionColumn: ColumnDef<TData, unknown> = {
      id: "select",
      enableSorting: false,
      header: ({ table }) => (
        <input
          type="checkbox"
          aria-label="Select all rows"
          checked={table.getIsAllPageRowsSelected()}
          onChange={table.getToggleAllPageRowsSelectedHandler()}
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          aria-label="Select row"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
        />
      )
    };

    return [selectionColumn, ...columns];
  }, [columns, enableRowSelection]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    getRowId: rowId,
    state: { sorting, pagination, rowSelection, globalFilter },
    onSortingChange: (updater) => {
      const next =
        typeof updater === "function" ? updater(sorting) : (updater as SortingState);
      onSortingChange?.(next);
      if (!onSortingChange) setUncontrolledSorting(next);
    },
    onPaginationChange: (updater) => {
      const next =
        typeof updater === "function"
          ? updater(pagination)
          : (updater as PaginationState);
      onPaginationChange?.(next);
      if (!onPaginationChange) setUncontrolledPagination(next);
    },
    onRowSelectionChange: (updater) => {
      const next =
        typeof updater === "function"
          ? updater(rowSelection)
          : (updater as RowSelectionState);
      onRowSelectionChange?.(next);
      if (!onRowSelectionChange) setUncontrolledSelection(next);
    },
    onGlobalFilterChange: (updater) => {
      const next =
        typeof updater === "function" ? updater(globalFilter) : String(updater);
      onGlobalFilterChange?.(next);
      if (!onGlobalFilterChange) setUncontrolledGlobalFilter(next);
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection,
    manualSorting: serverSide,
    manualPagination: serverSide,
    pageCount
  });

  const selectedRows = useMemo(
    () => table.getSelectedRowModel().rows.map((row) => row.original),
    [table]
  );

  const hasData = data.length > 0;
  const isLoading = Boolean(fetchState?.loading);
  const resolvedPageCount =
    pageCount ?? Math.max(1, Math.ceil((totalRows ?? data.length) / pagination.pageSize));

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-3">
        {enableGlobalFilter ? (
          <input
            className="min-w-64 rounded-md border border-border bg-background px-3 py-2 text-sm"
            placeholder="Search..."
            value={globalFilter}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
            aria-label="Global filter"
          />
        ) : null}

        {bulkActions.map((action) => (
          <button
            key={action.id}
            type="button"
            disabled={selectedRows.length === 0}
            className={cn(
              "rounded-md border border-border px-3 py-2 text-sm font-medium",
              "disabled:cursor-not-allowed disabled:opacity-40"
            )}
            onClick={() => void action.onClick(selectedRows)}
          >
            {action.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-border bg-muted/40">
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-3 py-2 text-left font-semibold">
                    {header.isPlaceholder ? null : (
                      <button
                        type="button"
                        className={cn(
                          "inline-flex items-center gap-1",
                          header.column.getCanSort() ? "cursor-pointer" : "cursor-default"
                        )}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: "^",
                          desc: "v"
                        }[header.column.getIsSorted() as "asc" | "desc"] ?? null}
                      </button>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td
                  colSpan={tableColumns.length}
                  className="px-3 py-10 text-center text-foreground/65"
                >
                  {fetchState?.error ? `Failed to load: ${fetchState.error}` : "Loading data..."}
                </td>
              </tr>
            ) : hasData ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-b border-border/70">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-3 py-2">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={tableColumns.length}
                  className="px-3 py-10 text-center text-foreground/65"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border p-3 text-sm">
        <p className="text-foreground/70">
          {totalRows ?? data.length} total rows
          {selectedRows.length > 0 ? ` | ${selectedRows.length} selected` : ""}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-md border border-border px-3 py-1.5 disabled:opacity-40"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </button>
          <span>
            Page {pagination.pageIndex + 1} of {resolvedPageCount}
          </span>
          <button
            type="button"
            className="rounded-md border border-border px-3 py-1.5 disabled:opacity-40"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
