'use client';

import { useState } from 'react';
import { CircleHelp } from 'lucide-react';

export default function SupportPortalButton() {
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
    <div className='fixed right-6 bottom-6 z-50'>
      <button
        type='button'
        onClick={handleClick}
        disabled={loading}
        aria-label='Open support portal'
        className='group inline-flex cursor-pointer items-center justify-center gap-0 rounded-[25px] bg-[rgba(149,180,0,0.80)] p-1.5 shadow-[0_3px_4px_0_rgba(0,0,0,0.10)] transition-all duration-300 ease-in-out hover:gap-2.5 hover:bg-[rgba(149,180,0,0.60)] hover:px-2.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60'
      >
        <span className='text-accent-1 flex h-6 w-6 shrink-0 items-center justify-center'>
          <CircleHelp className='size-6' />
        </span>

        <span className='text-normal-text text-accent-1 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity] duration-300 ease-in-out group-hover:max-w-16 group-hover:opacity-100'>
          {loading ? '...' : 'Help'}
        </span>
      </button>
    </div>
  );
}
