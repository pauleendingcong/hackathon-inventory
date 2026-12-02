import { CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/custom/button';

export function ApproveRejectButtons({
  approveFn,
  rejectFn,
  hideReject = false,
}: Readonly<{
  approveFn: () => void;
  rejectFn: () => void;
  hideReject?: boolean;
}>) {
  return (
    <>
      <Button
        preset='c'
        onClick={approveFn}
        startIcon={
          <CheckCircle2
            className='stroke-2'
            style={{ fill: 'var(--chart-assigned)', stroke: 'white' }}
          />
        }
      >
        <span className='text-normal-text'>Approve</span>
      </Button>
      {!hideReject && (
        <Button
          preset='c'
          onClick={rejectFn}
          startIcon={
            <XCircle
              className='stroke-2'
              style={{ fill: 'var(--chart-rejected)', stroke: 'white' }}
            />
          }
        >
          <span className='text-normal-text'>Reject</span>
        </Button>
      )}
    </>
  );
}
