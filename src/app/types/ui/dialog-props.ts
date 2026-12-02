import type * as React from 'react';
import type * as DialogPrimitive from '@radix-ui/react-dialog';

/**
 * Props for `DialogContent` in `src/components/custom/dialog`.
 *
 * The other dialog parts are straight pass-throughs of their Radix primitive's
 * props, so they take `React.ComponentProps<typeof DialogPrimitive.X>` inline
 * rather than aliasing it here. `DialogContent` is the one part that adds an
 * option of its own.
 */
export type DialogContentProps = React.ComponentProps<
  typeof DialogPrimitive.Content
> & {
  /** Renders the built-in top-right close button. Defaults to `true`. */
  showCloseButton?: boolean;
};
