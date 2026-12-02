'use client';

import { type SidebarProps } from '@/components/sidebar/SidebarContent';
import { Button } from '@/components/custom/button';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Loader2, TriangleAlert } from 'lucide-react';
import { useState } from 'react';

export default function SidebarFooter({ isCollapsed }: Readonly<SidebarProps>) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch('/api/ticket-token');
      const { url } = await res.json();
      window.open(url, '_blank', 'noopener,noreferrer');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={`flex flex-col gap-2 ${isCollapsed ? 'items-center' : 'items-start'}`}
    >
      {isCollapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type='button'
              preset='p'
              onClick={handleClick}
              disabled={loading}
              className='hover:bg-primary-2/10 text-accent-5'
            >
              {loading ? (
                <Loader2 className='size-5 animate-spin' />
              ) : (
                <TriangleAlert className='size-5' />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side='right' className='ml-2'>
            Report an Issue
          </TooltipContent>
        </Tooltip>
      ) : (
        <Button
          type='button'
          preset='p'
          onClick={handleClick}
          disabled={loading}
          className='text-accent-5 hover:text-primary-1 animate-in fade-in flex gap-2 duration-300 hover:bg-transparent'
        >
          {loading ? (
            <Loader2 className='size-5 animate-spin' />
          ) : (
            <TriangleAlert className='size-5' />
          )}
          <span className='text-normal-text'>
            {loading ? 'Redirecting...' : 'Report an Issue'}
          </span>
        </Button>
      )}

      {!isCollapsed && (
        <>
          <Separator />

          <h3 className='text-accent-5 text-normal-text animate-in fade-in w-full pl-3 duration-300'>
            Version {process.env.APP_VERSION}
          </h3>
        </>
      )}
    </div>
  );
}
