'use client';

import {
  Controller,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '../field';
import { type ReactNode } from 'react';
import { type FormControlProps } from './types';

type FormBaseProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = FormControlProps<TFieldValues, TName, TTransformedValues> & {
  required?: boolean;
  children: (
    field: Parameters<
      ControllerProps<TFieldValues, TName, TTransformedValues>['render']
    >[0]['field'] & {
      'aria-invalid': boolean;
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
      required?: boolean;
      optional?: boolean;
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
  optional = false,
  showError = true,
}: FormBaseProps<TFieldValues, TName, TTransformedValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={`${className}`}>
          {label && (
            <FieldLabel className='text-accent-6 gap-1'>
              <p className='text-medium-text m-0'>
                {label} {required && <span className='text-rejected'>*</span>}
              </p>
              {optional && (
                <span className='text-accent-4 text-normal'>(Optional)</span>
              )}
            </FieldLabel>
          )}
          {children({
            ...field,
            id: field.name,
            'aria-invalid': fieldState.invalid,
            placeholder: placeholder ?? '',
            className: className ?? '',
            options: options,
            disabled: disabled,
            startadornment,
            endadornment,
          })}
          {showError && fieldState.invalid && (
            <FieldError errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}
