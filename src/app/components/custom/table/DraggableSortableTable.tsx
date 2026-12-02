"use client";

import { type ReactNode } from "react";
import {
  closestCenter,
  DndContext,
  type useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { type Row, type Table } from "@tanstack/react-table";
import {
  Table as UiTable,
  TableBody,
  TableCell,
  TableRow,
} from "@/src/app/components/ui/table";
import { DraggableTableHeader } from "./DraggableTableHeader";
import { DraggableRow } from "./DraggableRow";
import { type LeaveRow } from "@/features/leave-management/schema/schema";
import { type ShiftRequestRow } from "@/features/shifts/schema/schema";

type RequestRow = LeaveRow | ShiftRequestRow;

export function DraggableSortableTable<TData extends RequestRow>({
  table,
  dataIds,
  sensors,
  sortableId,
  onDragEnd,
  onRowClick,
  emptyState,
  wrapperClassName = "overflow-hidden rounded-lg border",
  headerVariant = "default",
}: Readonly<{
  table: Table<TData>;
  dataIds: UniqueIdentifier[];
  sensors: ReturnType<typeof useSensors>;
  sortableId: string;
  onDragEnd: (event: DragEndEvent) => void;
  onRowClick: (row: Row<RequestRow>) => void;
  emptyState: ReactNode;
  wrapperClassName?: string;
  headerVariant?: "default" | "legacy";
}>) {
  return (
    <div className={wrapperClassName}>
      <DndContext
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={onDragEnd}
        sensors={sensors}
        id={sortableId}
        autoScroll={false}
      >
        <UiTable className="border-separate border-spacing-0 overflow-hidden rounded-md">
          <DraggableTableHeader table={table} variant={headerVariant} />
          <TableBody>
            {table.getRowModel().rows.length > 0 ? (
              <SortableContext
                items={dataIds}
                strategy={verticalListSortingStrategy}
              >
                {table.getRowModel().rows.map((row) => (
                  <DraggableRow
                    key={row.id}
                    row={row}
                    onRowClick={onRowClick}
                  />
                ))}
              </SortableContext>
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleLeafColumns().length}
                  className="h-24 text-center"
                >
                  {emptyState}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </UiTable>
      </DndContext>
    </div>
  );
}
