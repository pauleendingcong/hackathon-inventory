'use client';

import { Clock } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '../input-group';
import { formatTo24Hour } from '@/lib/utils/formatTo24Hour';
import { FormBase } from './FormBase';
import { type FormControlFunction } from './types';

export const FormTime24HourInput: FormControlFunction = (props) => {
  return (
    <FormBase {...props}>
      {(field) => (
        <InputGroup>
          <InputGroupInput
            {...field}
            placeholder={field.placeholder}
            maxLength={5}
            type='text'
            disabled={field.disabled}
            onChange={(e) => {
              const raw = e.target.value;

              // keep only digits
              const cleaned = raw.replaceAll(/\D/g, '');

              // format to 24-hour HH:mm string
              const formatted = formatTo24Hour(cleaned);

              field.onChange(formatted);
            }}
          />
          <InputGroupAddon>
            <Clock />
          </InputGroupAddon>
        </InputGroup>
      )}
    </FormBase>
  );
};
