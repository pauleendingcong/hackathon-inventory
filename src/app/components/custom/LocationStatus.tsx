'use client';

import { IconCircleCheckFilled, IconCircleXFilled } from '@tabler/icons-react';

interface LocationStatusProps {
  isActive: boolean;
}

export function LocationStatus({ isActive }: Readonly<LocationStatusProps>) {
  return (
    <div className='text-foreground flex items-center justify-center gap-2 text-sm [&>svg]:size-4.5'>
      {isActive ? (
        <>
          <IconCircleCheckFilled className='fill-primary-1' />
          Active
        </>
      ) : (
        <>
          <IconCircleXFilled className='fill-rejected' /> Inactive
        </>
      )}
    </div>
  );
}
