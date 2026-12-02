"use client";

import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { type LucideIcon } from "lucide-react";
import { Switch } from "@/components/custom/Switch";
import { cn } from "@/src/lib/utils";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/custom/Field";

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
  className = "",
}: Readonly<FormSwitchFieldProps<T>>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Field
          orientation="horizontal"
          data-disabled={disabled}
          className={cn("gap-4 rounded-lg border px-4 py-2", className)}
        >
          <Switch
            id={name}
            checked={checked ?? field.value}
            disabled={disabled}
            onCheckedChange={(checkedValue) => {
              // Exactly one write per toggle: when the consumer supplies
              // `onCheckedChange` it owns the form write (its field may not be a
              // boolean). Writing `field.onChange` first too would push a
              // transient wrong value through the resolver and cost an extra
              // validate + render before the thumb moves.
              if (onCheckedChange) {
                onCheckedChange(checkedValue);
                return;
              }
              field.onChange(checkedValue);
            }}
          />
          <FieldContent>
            <FieldLabel
              htmlFor={name}
              className="text-body-medium-medium cursor-pointer"
            >
              {Icon && <Icon className="size-4" />}
              {label}
            </FieldLabel>
            <FieldDescription>{description}</FieldDescription>
          </FieldContent>
        </Field>
      )}
    />
  );
}
