import type * as React from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { inputVariants } from '@/components/custom/input/inputVariants';

/**
 * Props for the shared `Input` in `src/components/custom/input`.
 *
 * `variant` is derived from `inputVariants` rather than restated here, so
 * adding a variant to the cva config widens this type automatically.
 */
export type InputProps = React.ComponentProps<'input'> &
  VariantProps<typeof inputVariants>;
