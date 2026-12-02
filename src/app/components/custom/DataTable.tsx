"use client";

import { useEffect, useState } from "react";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  type SortingState,
  type VisibilityState,
  type ColumnFiltersState,
  getFilteredRowModel,
  getPaginationRowModel,
  type Row,
} from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/app/components/ui/table";
import { cn } from "@/src/lib/utils";
import { EmptyData } from "./EmptyData";
import TablePagination from "@/components/custom/table/TablePagination";

// Types
export interface DataTableRow {
  id?: string;
}

// A border on <tr> doesn't reliably paint under the table layout algorithm —
// box-shadow does. Matches the row-divider color/technique already
// established in the Categories tab (ShiftCategoryTabs/CollapsibleRow).
const ROW_BOTTOM_SHADOW = "shadow-[0_1px_0_0_var(--color-accent-3)]";

interface SortableRowProps<TData extends DataTableRow> {
  row: Row<TData>;
  children: React.ReactNode;
}

// Sortable Row Component
const SortableRow = <TData extends DataTableRow>({
  row,
  children,
}: SortableRowProps<TData>) => {
  const { setNodeRef, transform, transition, isDragging } = useSortable({
    id: row.original.id ?? "",
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <TableRow
      ref={setNodeRef}
      style={style}
      data-state={row.getIsSelected() && "selected"}
      className={cn("text-accent-6 hover:bg-gray-50", ROW_BOTTOM_SHADOW)}
    >
      {children}
    </TableRow>
  );
};

// Main DataTable Component
interface DataTableProps<TData extends DataTableRow> {
  columns: ColumnDef<TData, unknown>[];
  data: TData[];
  pageSize?: number;
  enableRowSelection?: boolean;
  onSelectionChange?: (ids: string[]) => void;
}

export function DataTable<TData extends DataTableRow>({
  columns,
  data,
  pageSize = 10,
  enableRowSelection = true,
  onSelectionChange,
}: Readonly<DataTableProps<TData>>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});

  // Add selection column if enabled
  const tableColumns: ColumnDef<TData, unknown>[] = enableRowSelection
    ? [
        {
          id: "select",
          header: ({ table }) => (
            <Checkbox
              checked={
                table.getIsAllPageRowsSelected() ||
                (table.getIsSomePageRowsSelected() ? "indeterminate" : false)
              }
              onCheckedChange={(value) =>
                table.toggleAllPageRowsSelected(!!value)
              }
              aria-label="Select all"
              className="mx-2"
            />
          ),
          cell: ({ row }) => (
            <Checkbox
              checked={row.getIsSelected()}
              onCheckedChange={(value) => row.toggleSelected(!!value)}
              aria-label="Select row"
              className="mx-2"
            />
          ),
          enableSorting: false,
          enableHiding: false,
        },
        ...columns,
      ]
    : columns;

  const table = useReactTable({
    data,
    columns: tableColumns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    initialState: {
      pagination: {
        pageSize,
      },
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  useEffect(() => {
    if (!onSelectionChange) {
      return;
    }

    const selectedIds = table
      .getSelectedRowModel()
      .rows.map((row) => row.original.id);

    onSelectionChange(
      selectedIds.filter((id): id is string => id !== undefined),
    );
  }, [onSelectionChange, rowSelection, table]);

  return (
    <div className="mt-2 flex flex-col">
      {/* Scrollable table container */}

      <Table className="border-separate border-spacing-0 rounded-sm border">
        <TableHeader className="bg-muted">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header, index) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    index > 1 ? "border-border border-l" : "",
                    index === headerGroup.headers.length - 1 && "rounded-tr-md",
                    "[&>button]:font-semibold",
                  )}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          <SortableContext
            items={data.map((item) => item.id ?? "")}
            strategy={verticalListSortingStrategy}
          >
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <SortableRow<TData> key={row.id} row={row}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="text-normal-text">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </SortableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={
                    enableRowSelection ? columns.length + 2 : columns.length + 1
                  }
                  className="h-24 text-center"
                >
                  <EmptyData
                    title="No results"
                    description="There are no results as of the moment..."
                  />
                </TableCell>
              </TableRow>
            )}
          </SortableContext>
        </TableBody>
      </Table>

      {/* Pagination footer (always visible) */}
      <TablePagination table={table} />
    </div>
  );
}
