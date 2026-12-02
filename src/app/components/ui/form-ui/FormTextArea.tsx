'use client';

import { Textarea } from '../textarea';
import { FormBase } from './FormBase';
import { type FormControlFunction } from './types';

export const FormTextArea: FormControlFunction = (props) => {
  return (
    <FormBase {...props}>
      {(field) => (
        <div className='relative flex size-full min-h-0 flex-1 flex-col space-y-1'>
          <Textarea
            {...field}
            placeholder={field.placeholder}
            maxLength={props.maxLength ?? undefined}
            disabled={field.disabled}
            className={`${field.className}`}
          />

          {props.helperText && (
            <p className='text-muted-foreground absolute right-4 bottom-4 text-sm'>
              {props.helperText}
            </p>
          )}
        </div>
      )}
    </FormBase>
  );
};
