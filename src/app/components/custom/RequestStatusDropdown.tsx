'use client';

import {
  IconCircleCheckFilled,
  IconCircleXFilled,
  IconForbid2Filled,
} from '@tabler/icons-react';
import { capitalizeWords } from '@/lib/utils/capitalizeWords';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';
import { Status } from '@/lib/enums';
import { CircleX } from 'lucide-react';

interface RequestStatusDropdownProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  disabledValues?: string[];
}

const statusOptions = [
  {
    value: Status.APPROVED,
    icon: <IconCircleCheckFilled className='fill-primary-1' />,
  },
  {
    value: Status.REJECTED,
    icon: <IconCircleXFilled className='fill-rejected' />,
  },
  {
    value: Status.CANCELLED,
    icon: <CircleX />,
  },
];

export function RequestStatusDropdown({
  value,
  onChange,
  disabled = false,
  disabledValues = [],
}: Readonly<RequestStatusDropdownProps>) {
  const current = statusOptions.find((s) => {
    return s.value === value;
  });

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger className='w-full shadow-none'>
        {value === 'pending' ? (
          <div className='flex items-center gap-2'>
            <IconForbid2Filled className='fill-pending size-4 rotate-45' />
            <span className='text-normal-text'>{capitalizeWords(value)}</span>
          </div>
        ) : (
          <div className='flex items-center gap-2'>
            {current?.icon}
            <span className='text-normal-text'>{capitalizeWords(value)}</span>
          </div>
        )}
      </SelectTrigger>

      <SelectContent>
        {statusOptions.map((option) => {
          if (option.value === Status.CANCELLED) {
            return null;
          }
          return (
            <SelectItem
              key={option.value}
              value={option.value}
              showIndicator={false}
              disabled={disabledValues.includes(option.value)}
            >
              <div className='flex items-center gap-2'>
                {option.icon}
                <span className='text-normal-text'>
                  {capitalizeWords(option.value)}
                </span>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
