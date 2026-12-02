import type { VariantProps } from 'class-variance-authority';
import type * as React from 'react';

import type { buttonVariants } from '@/components/custom/button/buttonVariants';

/**
 * Props for the shared `Button` in `src/components/custom/button`.
 *
 * `preset` is derived from `buttonVariants` rather than restated here, so
 * adding a preset to the cva config widens this type automatically.
 *
 * There is no `variant` or `size` prop: a preset carries its own colour and
 * box, and a call site needing a different box writes the geometry in
 * `className`.
 */
export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Icon rendered before the label. Ignored when `asChild` is set. */
    startIcon?: React.ReactNode;
    /** Icon rendered after the label. Ignored when `asChild` is set. */
    endIcon?: React.ReactNode;
  };
