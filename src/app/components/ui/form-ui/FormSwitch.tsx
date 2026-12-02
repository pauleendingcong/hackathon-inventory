import * as React from "react";
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/src/lib/utils";

interface FormSwitchProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function FormSwitch<T extends FieldValues>({
  control,
  name,
  label,
  description,
  disabled = false,
  className,
}: Readonly<FormSwitchProps<T>>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className={cn("flex flex-col gap-2", className)}>
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <label
                htmlFor={name}
                className="leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {label}
              </label>
              {description && (
                <p className="text-muted-foreground text-sm">{description}</p>
              )}
            </div>
            <Switch
              id={name}
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          </div>
          {error && (
            <p className="text-destructive text-sm font-medium">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}
