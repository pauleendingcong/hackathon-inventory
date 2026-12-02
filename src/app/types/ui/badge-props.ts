import type * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';

import type { badgeVariants } from '@/components/custom/badge/badgeVariants';

/**
 * Props for the shared `Badge` in `src/components/custom/badge`.
 *
 * `variant` is derived from `badgeVariants` rather than restated here, so
 * adding a variant to the cva config widens this type automatically.
 */
export type BadgeProps = React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
    /**
     * Any CSS colour — a hex (`#0F8600`) or a theme var
     * (`var(--color-primary-1)`). With `variant='tint'`, the text takes it at
     * full opacity and the fill takes the same colour at 10%.
     */
    color?: string;
    /**
     * Leading icon, sized and coloured with the label. Ignored with `asChild`,
     * where the caller's own element owns the badge's content.
     */
    icon?: LucideIcon;
  };
