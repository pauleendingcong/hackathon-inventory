import { type ShiftWithEntryStatus } from '@/features/time-in/server/manualTimeEntryActions';
import { formatDate } from '@/lib/utils/formatDate';
import { Button } from '@/components/custom/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Briefcase, ChevronDown } from 'lucide-react';

export function ShiftDropdown({
  options,
  setValue,
  value,
}: Readonly<{
  options: ShiftWithEntryStatus[];
  setValue: (shiftId: string) => void;
  value?: string;
}>) {
  // derive selected shift from value prop instead of internal state
  const selectedShift = value
    ? options.find((s) => {
        const id = typeof s._id === 'string' ? s._id : s._id.toString();
        return id === value;
      })
    : null;

  const selectedLabel = selectedShift
    ? {
        label: `${selectedShift.shift_category_details?.shift_category_name ?? 'Shift'} (${selectedShift.shift_version_details?.start_time ?? '—'} - ${selectedShift.shift_version_details?.end_time ?? '—'})`,
        date: selectedShift.shift_date
          ? formatDate(selectedShift.shift_date)
          : '—',
      }
    : null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          preset='c'
          className={`justify-between ${selectedLabel ? 'text-foreground' : 'text-accent-5'}`}
        >
          <div className='flex items-center gap-2'>
            <Briefcase />
            {selectedLabel ? (
              <span className='flex items-center gap-4'>
                <span>{selectedLabel.label}</span>
                <span className='text-muted-foreground'>|</span>
                <span>{selectedLabel.date}</span>
              </span>
            ) : (
              'Select Shift'
            )}
          </div>
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-full'>
        <DropdownMenuGroup>
          {options.map((shift) => {
            const shiftId =
              typeof shift._id === 'string' ? shift._id : shift._id.toString();
            const categoryName =
              shift.shift_category_details?.shift_category_name ?? 'Shift';
            const startTime = shift.shift_version_details?.start_time ?? '—';
            const endTime = shift.shift_version_details?.end_time ?? '—';
            const shiftDate = shift.shift_date
              ? formatDate(shift.shift_date)
              : '—';

            return (
              <DropdownMenuItem key={shiftId} onClick={() => setValue(shiftId)}>
                <span className='flex items-center gap-6'>
                  <span>{`${categoryName} (${startTime} - ${endTime})`}</span>
                  <span className='text-muted-foreground'>|</span>
                  <span>{shiftDate}</span>
                </span>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
