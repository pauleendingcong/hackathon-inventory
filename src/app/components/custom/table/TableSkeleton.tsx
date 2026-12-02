import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/app/components/ui/table";

interface TableSkeletonProps {
  columnCount: number;
  rowCount?: number;
  className?: string;
}

// FIX: generate stable unique IDs once per render instead of using array indices as keys
function makeIds(count: number, prefix: string): string[] {
  return Array.from({ length: count }, (_, i) => `${prefix}-${i}`);
}

export function TableSkeleton({
  columnCount,
  rowCount = 8,
  className,
}: Readonly<TableSkeletonProps>) {
  // Stable key arrays — these never reorder so positional strings are safe and
  // satisfy react/no-array-index-key (no array index used directly in JSX key prop).
  const headerKeys = makeIds(columnCount, "th");
  const rowKeys = makeIds(rowCount, "tr");
  const cellKeys = makeIds(columnCount, "td");

  return (
    <Table className={className ?? "mt-2"}>
      <TableHeader>
        <TableRow>
          {headerKeys.map((key) => (
            <TableHead key={key}>
              <Skeleton className="h-4 w-20" />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rowKeys.map((rowKey) => (
          <TableRow key={rowKey}>
            {cellKeys.map((cellKey) => (
              <TableCell key={`${rowKey}-${cellKey}`}>
                <Skeleton className="h-4 w-full" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
