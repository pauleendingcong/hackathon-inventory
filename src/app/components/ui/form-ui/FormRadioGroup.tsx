import * as React from "react";
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { cn } from "@/src/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";

export interface FormRadioGroupOption {
  value: string;
  label: string;
}

export interface FormRadioGroupCircleStyle {
  /** Outer circle diameter in px. Default: 18 */
  size?: number;
  /** Border color when selected. Default: var(--Primary-2, #7A9800) */
  selectedStroke?: string;
  /** Fill color when selected. Default: var(--Primary-1, #F0F7D4) */
  selectedFill?: string;
  /** Inner dot color when selected. Default: var(--Primary-2, #7A9800) */
  selectedDot?: string;
  /** Border color when unselected. Default: var(--Accent-3, #E5E5E5) */
  unselectedStroke?: string;
}

interface FormRadioGroupProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  options: FormRadioGroupOption[];
  /** Rendered beside the label — e.g. an "Add Date" button that only appears for one option. */
  labelAction?: React.ReactNode;
  /** Customize the radio circle appearance. */
  circleStyle?: FormRadioGroupCircleStyle;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  showError?: boolean;
}

const DEFAULT_CIRCLE: Required<FormRadioGroupCircleStyle> = {
  size: 18,
  selectedStroke: "var(--Primary-2, #7A9800)",
  selectedFill: "var(--Primary-1, #F0F7D4)",
  selectedDot: "var(--Primary-2, #7A9800)",
  unselectedStroke: "var(--Accent-3, #E5E5E5)",
};

export function FormRadioGroup<T extends FieldValues>({
  control,
  name,
  label,
  options,
  labelAction,
  circleStyle,
  disabled = false,
  required = false,
  className,
  showError = true,
}: Readonly<FormRadioGroupProps<T>>) {
  const circle = { ...DEFAULT_CIRCLE, ...circleStyle };
  const dotSize = circle.size; // full size — clipped by overflow-hidden on outer circle

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const currentValue = field.value ?? options[0]?.value;

        return (
          <Field
            data-invalid={fieldState.invalid}
            className={cn("space-y-2", className)}
          >
            <div className="flex items-center justify-between gap-2">
              <FieldLabel className="gap-1 leading-none">
                {label} {required && <span className="text-rejected">*</span>}
              </FieldLabel>
              {labelAction && <div className="shrink-0">{labelAction}</div>}
            </div>

            <RadioGroup
              value={currentValue}
              onValueChange={field.onChange}
              disabled={disabled}
              className="flex gap-3"
            >
              {options.map((option) => {
                const isSelected = currentValue === option.value;
                return (
                  <label
                    key={option.value}
                    className={cn(
                      "flex flex-1 cursor-pointer items-center gap-2.5 rounded-md border px-4 py-2 shadow-[0_1px_2px_0_rgba(0,0,0,0.10)] transition-colors",
                      isSelected
                        ? "border-(--Primary-2,#7A9800)"
                        : "border-(--Accent-3,#E5E5E5) hover:bg-(--Accent-2,#F8F8F8)",
                      disabled && "cursor-not-allowed opacity-50",
                    )}
                  >
                    {/* Hidden native radio for a11y — visuals handled by custom circle below */}
                    <RadioGroupItem
                      value={option.value}
                      id={`${name}-${option.value}`}
                      className="sr-only"
                    />

                    {/* Custom circle */}
                    <span
                      aria-hidden
                      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 transition-colors"
                      style={{
                        width: circle.size,
                        height: circle.size,
                        borderColor: isSelected
                          ? circle.selectedStroke
                          : circle.unselectedStroke,
                        backgroundColor: isSelected
                          ? circle.selectedFill
                          : "transparent",
                      }}
                    >
                      {isSelected && (
                        <span
                          className="rounded-full"
                          style={{
                            width: dotSize,
                            height: dotSize,
                            backgroundColor: circle.selectedDot,
                          }}
                        />
                      )}
                    </span>

                    <span
                      className={cn(
                        "text-normal-text select-none",
                        isSelected
                          ? "text-accent-6 font-medium"
                          : "text-muted-foreground",
                      )}
                    >
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </RadioGroup>

            {showError && fieldState.invalid && (
              <FieldError errors={[fieldState.error]} />
            )}
          </Field>
        );
      }}
    />
  );
}
