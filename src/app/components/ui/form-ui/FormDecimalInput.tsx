"use client";

import { useState, useEffect, useRef } from "react";
import { Input } from "../input";
import { cn } from "@/src/lib/utils";
import { FormBase } from "./FormBase";
import { type FormControlProps } from "./types";
import { type FieldPath, type FieldValues } from "react-hook-form";

type FormDecimalInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FormControlProps<TFieldValues, TName> & {
  decimalPlaces?: number;
  /**
   * Fired after every valid keystroke with the current parsed value.
   * Use this instead of `onChange` to set override flags or react to
   * changes outside RHF — `onChange` is not a valid prop here since
   * FormControlProps does not include it.
   */
  onValueChange?: (value: number | undefined) => void;
};

export const FormDecimalInput = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  startadornment,
  endadornment,
  decimalPlaces = 1,
  onValueChange,
  ...props
}: FormDecimalInputProps<TFieldValues, TName>) => {
  return (
    <FormBase {...props}>
      {(field) => (
        <DecimalInputInner
          field={field}
          startadornment={startadornment}
          endadornment={endadornment}
          decimalPlaces={decimalPlaces}
          onValueChange={onValueChange}
        />
      )}
    </FormBase>
  );
};

type InnerProps = {
  field: {
    value: unknown;
    onChange: (value: number | undefined) => void;
    onBlur: () => void;
    disabled?: boolean;
    placeholder?: string;
    className?: string;
  };
  startadornment?: React.ReactNode;
  endadornment?: React.ReactNode;
  decimalPlaces: number;
  onValueChange?: (value: number | undefined) => void;
};

const DecimalInputInner = ({
  field,
  startadornment,
  endadornment,
  decimalPlaces,
  onValueChange,
}: InnerProps) => {
  const [display, setDisplay] = useState<string>(
    field.value == null ? "" : String(field.value),
  );

  // Track whether the user is currently editing so we never let an external
  // RHF re-render overwrite what they're typing (or just cleared).
  const isUserEditingRef = useRef(false);

  // Sync display only for genuine external changes (e.g. form.reset(), role
  // auto-fill via setValue). Ignored while the user is actively editing.
  useEffect(() => {
    if (isUserEditingRef.current) {
      return;
    }

    const rhfAsNumber = field.value == null ? undefined : Number(field.value);
    const displayAsNumber = display === "" ? undefined : Number(display);

    if (displayAsNumber !== rhfAsNumber) {
      setDisplay(field.value == null ? "" : String(field.value));
    }
  }, [field.value, display]);

  const inProgressPattern = new RegExp(
    String.raw`^-?\d*(\.\d{0,${decimalPlaces}})?$`,
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;

    if (!inProgressPattern.test(raw)) {
      return;
    }

    isUserEditingRef.current = true;
    setDisplay(raw);

    const next: number | undefined =
      raw === "" || raw.endsWith(".") ? undefined : Number(raw);

    field.onChange(next);
    onValueChange?.(next);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const trimmed = e.target.value.replace(/\.$/, "");
    const committed = trimmed === "" ? undefined : Number(trimmed);

    setDisplay(trimmed);
    field.onChange(committed);
    onValueChange?.(committed);

    // Allow external syncs again after the user leaves the field
    isUserEditingRef.current = false;
    field.onBlur();
  };

  return (
    <div className="relative">
      {startadornment && (
        <div className="text-muted-foreground absolute top-1/2 left-3 flex -translate-y-1/2 items-center [&>svg]:size-4">
          {startadornment}
        </div>
      )}

      {endadornment && (
        <div className="text-muted-foreground absolute top-1/2 right-3 flex -translate-y-1/2 items-center [&>svg]:size-4">
          {endadornment}
        </div>
      )}

      <Input
        value={display}
        placeholder={field.placeholder}
        inputMode="decimal"
        type="text"
        disabled={field.disabled}
        onChange={handleChange}
        onBlur={handleBlur}
        className={cn(
          startadornment && "pl-9",
          endadornment && "pr-12",
          field.className,
        )}
      />
    </div>
  );
};
