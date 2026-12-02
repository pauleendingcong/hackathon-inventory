'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';

export const DialogTrigger = (
  props: Readonly<React.ComponentProps<typeof DialogPrimitive.Trigger>>,
) => <DialogPrimitive.Trigger data-slot='dialog-trigger' {...props} />;
