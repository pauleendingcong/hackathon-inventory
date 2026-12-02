'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';

export const DialogClose = (
  props: Readonly<React.ComponentProps<typeof DialogPrimitive.Close>>,
) => <DialogPrimitive.Close data-slot='dialog-close' {...props} />;
