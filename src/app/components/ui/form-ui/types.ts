import {
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { type ReactNode } from 'react';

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
  required?: boolean;
  optional?: boolean;
  showError?: boolean;
  onKeyDownFn?: () => void;
};

export type FormControlFunction = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(
  props: FormControlProps<TFieldValues, TName, TTransformedValues>,
) => ReactNode;
