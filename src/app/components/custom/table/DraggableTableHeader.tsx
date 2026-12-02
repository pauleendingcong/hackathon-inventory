import { flexRender, type Table } from "@tanstack/react-table";
import {
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/app/components/ui/table";
import { cn } from "@/src/lib/utils";

function getLeftBorderClass(isLegacy: boolean, columnIndex: number): string {
  if (columnIndex <= 1) {
    return "";
  }
  return isLegacy ? "border-l border-gray-300" : "border-border border-l";
}

export function DraggableTableHeader<TData>({
  table,
  variant = "default",
}: Readonly<{
  table: Table<TData>;
  /**
   * 'legacy' matches the older request/shift table header style
   * (left border + top-left rounding + bold text) so those tables can share
   * this component without a visual change.
   */
  variant?: "default" | "legacy";
}>) {
  const isLegacy = variant === "legacy";

  return (
    <TableHeader className="bg-muted sticky top-0 z-10 divide-x divide-gray-300 border border-gray-300">
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id}>
          {headerGroup.headers.map((header, i) => (
            <TableHead
              key={header.id}
              colSpan={header.colSpan}
              className={cn(
                getLeftBorderClass(isLegacy, i),
                isLegacy && i === 0 && "rounded-tl-md",
                i === headerGroup.headers.length - 1 && "rounded-tr-md",
                isLegacy && "font-semibold",
              )}
            >
              {header.isPlaceholder
                ? null
                : flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
            </TableHead>
          ))}
        </TableRow>
      ))}
    </TableHeader>
  );
}
