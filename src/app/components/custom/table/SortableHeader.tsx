import { ArrowUp, ArrowDown, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/custom/button';
import { type Column } from '@tanstack/react-table';

function SortIcon({
  isSorted,
}: Readonly<{ isSorted: false | 'asc' | 'desc' }>) {
  if (isSorted === 'asc') {
    return <ArrowUp className='h-3.5 w-3.5 [&>svg]:size-[3.5]' />;
  }
  if (isSorted === 'desc') {
    return <ArrowDown className='h-3.5 w-3.5 [&>svg]:size-[3.5]' />;
  }
  return <ChevronsUpDown className='h-3.5 w-3.5 [&>svg]:size-[3.5]' />;
}

export function SortableHeader<TData>({
  column,
  title,
  classname,
}: Readonly<{
  column: Column<TData, unknown>;
  title: string;
  classname?: string;
}>) {
  const isSorted = column.getIsSorted();

  return (
    <div
      className={`${classname} text-accent-6 flex items-center justify-between gap-1`}
    >
      <span className='text-normal-text'>{title}</span>

      <Button
        preset='p'
        className='h-4 w-4 p-0'
        onClick={() => column.toggleSorting(isSorted === 'asc')}
      >
        <SortIcon isSorted={isSorted} />
      </Button>
    </div>
  );
}
