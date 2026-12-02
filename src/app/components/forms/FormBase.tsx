'use client';

import {
  Controller,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { type ReactNode } from 'react';
import { type InputVariant } from '@/components/custom/input';
import { type FormControlProps } from './types';
import { FieldRequirementIndicator } from './FieldRequirementIndicator';
import { resolveInputVariant } from './resolveInputVariant';
import { Field, FieldError, FieldLabel } from '@/components/custom/Field';

const LABEL_CLASS = 'text-body-medium-bold';
/** Sits under a section heading, so it stays quieter than the heading itself. */
const NESTED_LABEL_CLASS = 'text-body-medium-medium text-accent-5';

type FormBaseProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = FormControlProps<TFieldValues, TName, TTransformedValues> & {
  children: (
    field: Parameters<
      ControllerProps<TFieldValues, TName, TTransformedValues>['render']
    >[0]['field'] & {
      'aria-invalid': boolean;
      'aria-required': boolean;
      id: string;
      placeholder: string;
      className: string;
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
      variant: InputVariant;
    },
  ) => ReactNode;
};

export function FormBase<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>({
  children,
  control,
  label,
  name,
  placeholder,
  className,
  options,
  disabled,
  startadornment,
  endadornment,
  required = false,
  showIndicator = true,
  showError = true,
  nested = false,
  variant,
}: FormBaseProps<TFieldValues, TName, TTransformedValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={`${className}`}>
          {label && (
            <FieldLabel className='gap-1'>
              <p className={nested ? NESTED_LABEL_CLASS : LABEL_CLASS}>
                {label}
              </p>
              <FieldRequirementIndicator
                required={required}
                showIndicator={showIndicator}
              />
            </FieldLabel>
          )}
          {children({
            ...field,
            id: field.name,
            'aria-invalid': fieldState.invalid,
            'aria-required': required,
            placeholder: placeholder ?? '',
            className: className ?? '',
            options: options,
            disabled: disabled,
            startadornment,
            endadornment,
            variant: resolveInputVariant(fieldState.isDirty, variant),
          })}
          {showError && fieldState.invalid && (
            <FieldError errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}
