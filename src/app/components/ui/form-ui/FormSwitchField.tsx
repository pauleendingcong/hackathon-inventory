'use client';

import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { Switch } from '@/components/ui/switch';
import { type LucideIcon } from 'lucide-react';

interface FormSwitchFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  description: string;
  icon?: LucideIcon;
  disabled?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

/**
 * Reusable switch field component with icon, label, and description
 * Used for settings like "Lock Shift Category", "Show All Employees (Overrule)", etc.
 */
export function FormSwitchField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  icon: Icon,
  disabled = false,
  checked,
  onCheckedChange,
  className = '',
}: Readonly<FormSwitchFieldProps<T>>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div
          className={`flex items-center gap-4 rounded-lg border p-4 ${className}`}
        >
          <Switch
            id={name}
            checked={checked ?? field.value}
            disabled={disabled}
            onCheckedChange={(checkedValue) => {
              field.onChange(checkedValue);
              onCheckedChange?.(checkedValue);
            }}
          />
          <div className='space-y-0.5'>
            <label
              htmlFor={name}
              className='text-accent-6 flex cursor-pointer items-center gap-2 text-sm leading-none font-medium'
            >
              {Icon && <Icon className='h-4 w-4' />}
              {label}
            </label>
            <p className='text-muted-foreground text-sm'>{description}</p>
          </div>
        </div>
      )}
    />
  );
}
