'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';

export const DialogPortal = (
  props: Readonly<React.ComponentProps<typeof DialogPrimitive.Portal>>,
) => <DialogPrimitive.Portal data-slot='dialog-portal' {...props} />;
