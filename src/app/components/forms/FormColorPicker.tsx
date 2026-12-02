"use client";

import { useState } from "react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { HexColorPicker } from "react-colorful";
import { FieldError } from "@/components/ui/field"; // adjust to your project's field primitives
import { FieldRequirementIndicator } from "./FieldRequirementIndicator";
import { resolveInputVariant } from "./resolveInputVariant";
import { cn } from "@/src/lib/utils";
import { Input, type InputVariant } from "@/components/custom/input";
import { Label } from "@/src/app/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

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
  required?: boolean;
  variant?: InputVariant;
}

function ColorPickerAtom({
  value,
  onChange,
  disabled,
  id,
  required = false,
  variant,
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
  // Keep the swatch border in step with the hex input's variant border.
  const swatchBorder =
    variant === "newData" ? "border-accent-5" : "border-accent-4";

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
              "h-8.5 w-8.5 shrink-0 rounded-md border shadow-sm transition-all",
              "focus:outline-none",
              swatchBorder,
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
      <Input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        disabled={disabled}
        maxLength={7}
        placeholder="#000000"
        variant={variant}
        className="px-2 font-mono capitalize"
        aria-label="Hex color value"
        aria-required={required}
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
  /** Renders a red `*` on the label and sets `aria-required` on the controls. */
  required?: boolean;
  /** Set false when the requirement annotation lives on the parent section header. */
  showIndicator?: boolean;
  /**
   * Overrides the input styling. Left unset, the control switches to `newData`
   * on its own as soon as the field is dirtied.
   */
  variant?: InputVariant;
}

export function FormColorPickerField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  disabled,
  required = false,
  showIndicator = true,
  variant,
}: Readonly<FormColorPickerFieldProps<TFieldValues>>) {
  const id = `color-picker-${name}`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-2.5">
          {label && (
            <Label
              htmlFor={id}
              className="text-body-medium-bold text-accent-6 flex items-center gap-1"
            >
              {label}
              <FieldRequirementIndicator
                required={required}
                showIndicator={showIndicator}
              />
            </Label>
          )}
          <ColorPickerAtom
            id={id}
            value={field.value ?? ""}
            onChange={field.onChange}
            disabled={disabled}
            required={required}
            variant={resolveInputVariant(fieldState.isDirty, variant)}
          />
          {fieldState.error && (
            <FieldError>{fieldState.error.message}</FieldError>
          )}
        </div>
      )}
    />
  );
}
