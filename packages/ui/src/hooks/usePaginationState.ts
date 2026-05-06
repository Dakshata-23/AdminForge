import { useMemo, useState } from "react";

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

export interface UsePaginationOptions {
  initialPageIndex?: number;
  initialPageSize?: number;
}

export const usePaginationState = ({
  initialPageIndex = 0,
  initialPageSize = 10
}: UsePaginationOptions = {}) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: initialPageIndex,
    pageSize: initialPageSize
  });

  const api = useMemo(
    () => ({
      pagination,
      setPageIndex: (pageIndex: number) =>
        setPagination((prev) => ({ ...prev, pageIndex })),
      setPageSize: (pageSize: number) =>
        setPagination((prev) => ({ ...prev, pageSize, pageIndex: 0 })),
      nextPage: () =>
        setPagination((prev) => ({ ...prev, pageIndex: prev.pageIndex + 1 })),
      previousPage: () =>
        setPagination((prev) => ({
          ...prev,
          pageIndex: Math.max(prev.pageIndex - 1, 0)
        }))
    }),
    [pagination]
  );

  return api;
};
