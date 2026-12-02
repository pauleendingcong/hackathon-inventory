import { Button } from '@/components/custom/button';

type ClearFilterButton = {
  onClear: () => void;
};

export function ClearFilterButton({ onClear }: Readonly<ClearFilterButton>) {
  return (
    <Button
      preset='p'
      onClick={onClear}
      className='text-caption text-accent-5 h-8 px-3 hover:bg-gray-100 hover:text-gray-900'
    >
      Clear all
    </Button>
  );
}
