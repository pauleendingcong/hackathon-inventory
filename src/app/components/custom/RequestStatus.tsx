'use client';

import { Badge } from '@/components/ui/badge';
import { capitalizeWords } from '@/lib/utils/capitalizeWords';
import {
  IconCircleCheckFilled,
  IconCircleDashed,
  IconCircleXFilled,
  IconForbid2Filled,
} from '@tabler/icons-react';
import { CircleX } from 'lucide-react';

interface RequestStatusProps {
  status: string;
  className?: string;
}

export function RequestStatus({
  status,
  className,
}: Readonly<RequestStatusProps>) {
  const icon = {
    approved: <IconCircleCheckFilled className='fill-primary-1' />,
    rejected: <IconCircleXFilled className='fill-rejected' />,
    pending: <IconForbid2Filled className='fill-pending rotate-45' />,
    open: <IconCircleDashed className='text-secondary-1' />,
    cancelled: <CircleX />,
  }[status.toLowerCase()] ?? (
    <IconForbid2Filled className='fill-pending rotate-45' />
  );

  return (
    <Badge
      variant='ghost'
      className={`text-accent-5 font-normal [&>svg]:size-4 ${className}`}
    >
      {icon}
      <span className='text-normal-text'>{capitalizeWords(status)}</span>
    </Badge>
  );
}
