import { cva, type VariantProps } from 'class-variance-authority';

export const inputVariants = cva(
  [
    // layout & sizing
    'h-9 w-full rounded-md border px-4 py-2',
    // base appearance
    'text-body-medium-regular text-accent-6 bg-accent-1/50',
    // placeholder
    'placeholder:text-accent-6',
    // hover
    'hover:bg-accent-2/50',
    // focus
    'focus:border-accent-6 focus:outline-none',
    // disabled
    'disabled:border-accent-3 disabled:bg-accent-2/50 disabled:text-accent-4 disabled:cursor-not-allowed',
  ],
  {
    variants: {
      variant: {
        default: 'border-accent-4',
        newData: 'border-accent-5',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

/**
 * `default` — untouched field.
 * `newData` — the value differs from the data the form was loaded with
 * (empty → filled, or old value → new value).
 */
export type InputVariant = NonNullable<
  VariantProps<typeof inputVariants>['variant']
>;
