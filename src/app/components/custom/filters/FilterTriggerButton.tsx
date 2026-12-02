import { Settings2 } from 'lucide-react';
import { Button } from '@/components/custom/button';
import { DialogTrigger } from '@/components/custom/dialog';

/**
 * The "Filter" button every filter dialog opens from.
 *
 * Each feature's filter dialog repeated this same trigger markup, so it lives
 * here once instead. Renders inside a `Dialog`, which supplies the trigger's
 * open/close wiring.
 */
export function FilterTriggerButton() {
  return (
    <DialogTrigger asChild>
      <Button
        preset='c'
        startIcon={<Settings2 size={16} className='text-accent-6' />}
      >
        Filter
      </Button>
    </DialogTrigger>
  );
}
