'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';

export const Dialog = (
  props: Readonly<React.ComponentProps<typeof DialogPrimitive.Root>>,
) => <DialogPrimitive.Root data-slot='dialog' {...props} />;
