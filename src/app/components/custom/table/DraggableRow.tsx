import { TableCell, TableRow } from "@/src/app/components/ui/table";
import { type ShiftRequestRow } from "@/features/shifts/schema/schema";
import { cn } from "@/src/lib/utils";
import { type LeaveRow } from "@/types/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { flexRender, type Row } from "@tanstack/react-table";

const ROW_BOTTOM_SHADOW = "shadow-[0_1px_0_0_var(--color-accent-3)]";

export function DraggableRow({
  row,
  onRowClick,
}: Readonly<{
  row: Row<LeaveRow | ShiftRequestRow>;
  onRowClick: (row: Row<LeaveRow | ShiftRequestRow>) => void;
}>) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id,
  });

  return (
    <TableRow
      data-state={row.getIsSelected() && "selected"}
      data-dragging={isDragging}
      ref={setNodeRef}
      className={cn(
        "hover:bg-muted/50 text-accent-6 relative z-0 cursor-pointer data-[dragging=true]:z-10 data-[dragging=true]:opacity-80",
        ROW_BOTTOM_SHADOW,
      )}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      onClick={() => {
        if (!isDragging) {
          onRowClick(row);
        }
      }}
    >
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id} className="text-normal-text">
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  );
}
