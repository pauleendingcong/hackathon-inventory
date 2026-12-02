'use client';

import { Controller, type FieldPath, type FieldValues } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '../field';
import { Input } from '../input';
import { Slider } from '../slider';
import { type FormControlProps } from './types';
import { type ReactNode } from 'react';

type FormSliderProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = Omit<
  FormControlProps<TFieldValues, TName, TTransformedValues>,
  | 'type'
  | 'options'
  | 'step'
  | 'maxLength'
  | 'helperText'
  | 'startadornment'
  | 'endadornment'
  | 'disabledDates'
> & {
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  showExpectedHours?: boolean;
  expectedHours?: number;
};

export const FormSlider = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>({
  control,
  name,
  label,
  className,
  disabled,
  min = 0,
  max = 100,
  step = 1,
  showValue = false,
  showExpectedHours = false,
  expectedHours = 0,
}: FormSliderProps<TFieldValues, TName, TTransformedValues>): ReactNode => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          <div className='space-y-4'>
            <div className='flex items-center justify-between'>
              <FieldLabel>{label}</FieldLabel>
              {showValue && (
                <div className='flex items-center gap-2'>
                  <Input
                    type='number'
                    min={min}
                    max={max}
                    step={step}
                    value={field.value || min}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      field.onChange(val);
                    }}
                    onBlur={(e) => {
                      const val = Math.min(
                        max,
                        Math.max(min, Number(e.target.value) || min),
                      );
                      field.onChange(val);
                    }}
                    className='h-9 w-20 text-center'
                    disabled={disabled ?? field.disabled}
                  />
                  <span className='text-muted-foreground text-sm'>%</span>
                </div>
              )}
            </div>

            <div className='px-2'>
              <Slider
                min={min}
                max={max}
                step={step}
                value={[field.value || min]}
                onValueChange={(value) => field.onChange(value[0])}
                disabled={disabled ?? field.disabled}
                className='**:[[role=slider]]:border-primary-1 [&_.bg-primary]:bg-primary-1 w-full **:[[role=slider]]:bg-white'
              />
            </div>

            <div className='text-muted-foreground flex items-center justify-between px-1 text-xs'>
              <span>{min}%</span>
              {showExpectedHours && (
                <span className='text-foreground text-sm font-medium'>
                  Expected: {expectedHours || 0} hrs/week
                </span>
              )}
              <span>{max}%</span>
            </div>
          </div>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
