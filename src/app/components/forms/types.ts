import {
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { type ReactNode } from 'react';
import { type InputVariant } from '@/components/custom/input';

export type FormControlProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = {
  control: ControllerProps<TFieldValues, TName, TTransformedValues>['control'];
  name: TName;
  label: ReactNode;
  placeholder?: string;
  className?: string;
  type?: string;
  options?: { key: string; label: string; className?: string }[];
  step?: string;
  maxLength?: number;
  helperText?: string;
  disabled?: boolean;
  startadornment?: string | React.ReactNode;
  endadornment?: string | React.ReactNode;
  disabledDates?: Date[] | ((date: Date) => boolean);
  maxSelections?: number;
  /** Renders a red `*` on the label and sets `aria-required` on the control. */
  required?: boolean;
  /** Set false when the requirement annotation lives on the parent section header. */
  showIndicator?: boolean;
  /**
   * Set true when the field sits under a `FormSectionHeader`, so its own label
   * reads as a subheading (lighter colour, medium weight) instead of competing
   * with the section heading above it.
   */
  nested?: boolean;
  showError?: boolean;
  /**
   * Overrides the input styling. Left unset, the control switches to `newData`
   * on its own as soon as the field is dirtied.
   */
  variant?: InputVariant;
};

export type FormControlFunction = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(
  props: FormControlProps<TFieldValues, TName, TTransformedValues>,
) => ReactNode;
