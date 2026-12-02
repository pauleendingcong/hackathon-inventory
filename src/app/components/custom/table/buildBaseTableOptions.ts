import {
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
} from '@tanstack/react-table';
import { type useDataTableState } from '@/hooks/useDataTableState';

export function buildBaseTableOptions<
  TData extends { id: { toString(): string } },
>(tableState: ReturnType<typeof useDataTableState>) {
  return {
    state: {
      sorting: tableState.sorting,
      columnVisibility: tableState.columnVisibility,
      rowSelection: tableState.rowSelection,
      columnFilters: tableState.columnFilters,
      pagination: tableState.pagination,
    },
    getRowId: (row: TData) => row.id.toString(),
    enableRowSelection: true,
    onRowSelectionChange: tableState.setRowSelection,
    onSortingChange: tableState.setSorting,
    onColumnFiltersChange: tableState.setColumnFilters,
    onColumnVisibilityChange: tableState.setColumnVisibility,
    onPaginationChange: tableState.setPagination,
    getCoreRowModel: getCoreRowModel<TData>(),
    getFilteredRowModel: getFilteredRowModel<TData>(),
    getPaginationRowModel: getPaginationRowModel<TData>(),
    getSortedRowModel: getSortedRowModel<TData>(),
    getFacetedRowModel: getFacetedRowModel<TData>(),
    getFacetedUniqueValues: getFacetedUniqueValues<TData>(),
    columnResizeMode: 'onChange' as const,
    defaultColumn: {
      minSize: 50,
      size: 150,
      maxSize: 500,
    },
  };
}
