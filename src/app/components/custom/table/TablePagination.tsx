"use client";

import { Label } from "@/src/app/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconChevronsLeft,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsRight,
} from "@tabler/icons-react";
import { Button } from "@/components/custom/button";
import { type Table } from "@tanstack/react-table";

interface TablePaginationProps<TData> {
  table: Table<TData>;
  /**
   * Overrides the default "{selected} of {total} row(s) selected." text —
   * e.g. the Categories tab's hierarchical (category + version) count,
   * which can't be derived from table.getFilteredSelectedRowModel() alone.
   */
  selectedLabel?: React.ReactNode;
  /** Overrides the default "Rows per page" wording. */
  perPageLabel?: string;
}

export default function TablePagination<TData>({
  table,
  selectedLabel,
  perPageLabel = "Rows per page",
}: Readonly<TablePaginationProps<TData>>) {
  return (
    <div className="mt-4 flex items-center justify-between px-4">
      {/* Selected rows */}
      <div className="text-accent-6 text-normal-text">
        {selectedLabel ?? (
          <>
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </>
        )}
      </div>

      <div className="flex w-full items-center gap-8 lg:w-fit">
        {/* Rows per page */}
        <div className="text-accent-6 hidden items-center gap-2 lg:flex">
          <Label htmlFor="rows-per-page" className="text-normal-text">
            {perPageLabel}
          </Label>

          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => table.setPageSize(Number(value))}
          >
            <SelectTrigger size="sm" className="w-20" id="rows-per-page">
              <SelectValue />
            </SelectTrigger>

            <SelectContent side="top">
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Current page */}
        <div className="text-normal-text text-accent-6 flex w-fit items-center justify-center">
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </div>

        {/* Buttons */}
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {/* First page */}
          <Button
            preset="c"
            className="hidden size-9 p-0 lg:flex"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            endIcon={<IconChevronsLeft />}
          >
            <span className="sr-only">Go to first page</span>
          </Button>

          {/* Previous page */}
          <Button
            preset="c"
            className="size-9 p-0"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            endIcon={<IconChevronLeft />}
          >
            <span className="sr-only">Go to previous page</span>
          </Button>

          {/* Next page */}
          <Button
            preset="c"
            className="size-9 p-0"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            endIcon={<IconChevronRight />}
          >
            <span className="sr-only">Go to next page</span>
          </Button>

          {/* Last page */}
          <Button
            preset="c"
            className="hidden size-9 p-0 lg:flex"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            endIcon={<IconChevronsRight />}
          >
            <span className="sr-only">Go to last page</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
