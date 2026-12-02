'use client';

import { Clock } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '../input-group';
import { FormBase } from './FormBase';
import { type FormControlFunction } from './types';

export const FormTimeInput: FormControlFunction = (props) => {
  return (
    <FormBase {...props}>
      {(field) => (
        <InputGroup>
          <InputGroupInput
            type='time'
            step={props.step ?? '60'}
            disabled={field.disabled}
            {...field}
          />
          <InputGroupAddon>
            <Clock />
          </InputGroupAddon>
        </InputGroup>
      )}
    </FormBase>
  );
};
