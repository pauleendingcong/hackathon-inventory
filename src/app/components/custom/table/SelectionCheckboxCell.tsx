'use client';

import { Checkbox, type CheckboxProps } from '@/components/ui/checkbox';

/**
 * Table "select" column cell — wraps a Checkbox and stops click/keydown
 * propagation so toggling selection doesn't also trigger the row's own
 * click handler (e.g. opening a details view). The Checkbox itself is a
 * real interactive element (Radix button, role="checkbox"), so no
 * wrapper role or event-listener workaround is needed for a11y.
 */
export function SelectionCheckboxCell({
  className = 'flex items-center justify-center',
  onClick,
  onKeyDown,
  onMouseDown,
  ...props
}: CheckboxProps & { className?: string }) {
  return (
    <div className={className}>
      <Checkbox
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
        }}
        onKeyDown={(e) => {
          e.stopPropagation();
          onKeyDown?.(e);
        }}
        onMouseDown={(e) => {
          e.stopPropagation();
          onMouseDown?.(e);
        }}
        {...props}
      />
    </div>
  );
}
