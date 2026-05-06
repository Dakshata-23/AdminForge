import type {
  ColumnDef,
  PaginationState,
  RowSelectionState,
  SortingState
} from "@tanstack/react-table";

export interface DataTableFetchState {
  loading?: boolean;
  error?: string;
}

export interface DataTableBulkAction<TData> {
  id: string;
  label: string;
  onClick: (rows: TData[]) => void | Promise<void>;
}

export interface DataTableProps<TData> {
  data: TData[];
  columns: Array<ColumnDef<TData, any>>;
  rowId?: (row: TData, index: number) => string;
  enableRowSelection?: boolean;
  serverSide?: boolean;
  totalRows?: number;
  pageCount?: number;
  fetchState?: DataTableFetchState;
  emptyMessage?: string;
  sorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
  pagination?: PaginationState;
  onPaginationChange?: (pagination: PaginationState) => void;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (selection: RowSelectionState) => void;
  bulkActions?: Array<DataTableBulkAction<TData>>;
  enableGlobalFilter?: boolean;
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
}
