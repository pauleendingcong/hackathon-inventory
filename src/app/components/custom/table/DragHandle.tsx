import { Button } from '@/components/custom/button';
import { useSortable } from '@dnd-kit/sortable';
import { IconGripVertical } from '@tabler/icons-react';

// Create a separate component for the drag handle
export function DragHandle({ id }: Readonly<{ id: number | string }>) {
  const { attributes, listeners } = useSortable({
    id,
  });

  return (
    <Button
      {...attributes}
      {...listeners}
      preset='p'
      className='text-muted-foreground size-7 size-9 p-0 hover:bg-transparent'
      startIcon={<IconGripVertical className='text-muted-foreground size-3' />}
    >
      <span className='sr-only'>Drag to reorder</span>
    </Button>
  );
}
