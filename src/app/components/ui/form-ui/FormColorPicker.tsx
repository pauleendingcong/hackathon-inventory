"use client";

/**
 * FormColorPickerField
 *
 * A reusable react-hook-form field that combines:
 *  - A color swatch button (opens a popover with react-colorful's HexColorPicker)
 *  - A plain hex text input
 *
 * Usage:
 *   <FormColorPickerField
 *     control={form.control}
 *     name="border_color"
 *     label="Border Color"
 *   />
 *
 * Install dependency:
 *   npm install react-colorful
 */

import { useState } from "react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { HexColorPicker } from "react-colorful";
import { FieldError } from "@/components/ui/field"; // adjust to your project's field primitives
import { cn } from "@/src/lib/utils";
import { Label } from "../label";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Ensure the string is a valid 6-char hex (with or without leading #). */
function normalizeHex(value: string): string {
  const stripped = value.replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(stripped)) {
    return `#${stripped.toUpperCase()}`;
  }
  return value;
}

function isValidHex(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value);
}

// ---------------------------------------------------------------------------
// Single color picker atom (no react-hook-form coupling)
// ---------------------------------------------------------------------------

interface ColorPickerAtomProps {
  value: string;
  onChange: (hex: string) => void;
  disabled?: boolean;
  id?: string;
}

function ColorPickerAtom({
  value,
  onChange,
  disabled,
  id,
}: Readonly<ColorPickerAtomProps>) {
  // localInput is only active while the text field is focused.
  // When the field is not focused we display the prop `value` directly,
  // which keeps the input in sync with external changes without needing
  // an effect or accessing a ref during render.
  const [localInput, setLocalInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Displayed text: live local state while the user is typing, prop value otherwise.
  const inputValue = isFocused ? localInput : value;

  const handlePickerChange = (hex: string) => {
    onChange(hex.toUpperCase());
  };

  const handleInputFocus = () => {
    setLocalInput(value);
    setIsFocused(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value;
    // Auto-prepend # if user starts typing without it
    if (raw && !raw.startsWith("#")) {
      raw = `#${raw}`;
    }
    setLocalInput(raw);
    const normalized = normalizeHex(raw);
    if (isValidHex(normalized)) {
      onChange(normalized);
    }
  };

  const handleInputBlur = () => {
    setIsFocused(false);
    const normalized = normalizeHex(localInput);
    if (isValidHex(normalized)) {
      onChange(normalized);
    }
    // If the typed value was invalid, isFocused is now false so the input
    // automatically reverts to displaying the last valid prop value.
  };

  const displayColor = isValidHex(value) ? value : "#6366F1";

  return (
    <div className="relative flex items-center gap-2">
      {/* Swatch button */}
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            id={id}
            disabled={disabled}
            className={cn(
              "border-accent-4 h-8.5 w-8.5 rounded-md border shadow-sm transition-all *:shrink-0",
              "focus:outline-none",
              disabled && "cursor-not-allowed opacity-50",
            )}
            style={{ backgroundColor: displayColor }}
            aria-label="Open color picker"
          />
        </PopoverTrigger>
        {/* Rendered in a portal so it escapes the dialog's overflow clipping. */}
        <PopoverContent align="start" className="w-auto rounded-xl p-3">
          <HexColorPicker color={displayColor} onChange={handlePickerChange} />
          <p className="mt-2 text-center font-mono text-xs text-zinc-500">
            {displayColor}
          </p>
        </PopoverContent>
      </Popover>

      {/* Hex text input */}
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        disabled={disabled}
        maxLength={7}
        placeholder="#000000"
        className={cn(
          "h-9 w-full rounded-md border border-zinc-300 bg-white px-2 font-mono text-sm capitalize",
          "focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1 focus:outline-none",
          "placeholder:text-zinc-400",
          disabled && "cursor-not-allowed opacity-50",
        )}
        aria-label="Hex color value"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// react-hook-form wrapper
// ---------------------------------------------------------------------------

interface FormColorPickerFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;
  disabled: boolean;
}

export function FormColorPickerField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  disabled,
}: Readonly<FormColorPickerFieldProps<TFieldValues>>) {
  const id = `color-picker-${name}`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-2.5">
          {label && (
            <Label htmlFor={id} className="text-body-medium-bold text-accent-6">
              {label}
            </Label>
          )}
          <ColorPickerAtom
            id={id}
            value={field.value ?? ""}
            onChange={field.onChange}
            disabled={disabled}
          />
          {fieldState.error && (
            <FieldError>{fieldState.error.message}</FieldError>
          )}
        </div>
      )}
    />
  );
}
