'use client';

import { IconFolderCode } from '@tabler/icons-react';
import { ArrowUpRightIcon } from 'lucide-react';

import { Button } from '@/components/custom/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

interface EmptyDataProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  learnMoreHref?: string;
}

export function EmptyData({
  icon = <IconFolderCode />,
  title,
  description,
  primaryActionLabel,
  secondaryActionLabel,
  onPrimaryAction,
  onSecondaryAction,
  learnMoreHref,
}: Readonly<EmptyDataProps>) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant='icon'>{icon}</EmptyMedia>

        <EmptyTitle className='text-accent-6 font-bold'>{title}</EmptyTitle>

        <EmptyDescription className='text-normal-text text-accent-5'>
          {description}
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent>
        <div className='flex gap-2'>
          {primaryActionLabel && (
            <Button preset='b' onClick={onPrimaryAction}>
              {primaryActionLabel}
            </Button>
          )}

          {secondaryActionLabel && (
            <Button preset='c' onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      </EmptyContent>

      {learnMoreHref && (
        <Button preset='q' asChild className='text-muted-foreground h-6 px-3'>
          <a href={learnMoreHref}>
            Learn More <ArrowUpRightIcon />
          </a>
        </Button>
      )}
    </Empty>
  );
}
