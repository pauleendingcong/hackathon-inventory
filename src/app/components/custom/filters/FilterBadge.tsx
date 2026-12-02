import { X } from 'lucide-react';
import React from 'react';

type FilterBadgeProps = {
  label: string;
  value: React.ReactNode;
  onRemove: () => void;
};

export function FilterBadge({
  label = 'label',
  value,
  onRemove,
}: Readonly<FilterBadgeProps>) {
  return (
    <div className='border-accent-3 flex items-center gap-1.5 rounded-full border bg-white px-2.5 py-1 text-xs font-medium'>
      <span className='text-muted-foreground'>{label}:</span>
      {value}
      <X
        onClick={onRemove}
        className='text-accent-4 hover:text-accent-5 size-3 cursor-pointer'
      />
    </div>
  );
}
