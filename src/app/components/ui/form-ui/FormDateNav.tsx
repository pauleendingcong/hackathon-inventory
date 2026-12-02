import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { cn } from "@/src/lib/utils";
import { Button } from "@/components/custom/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";

const currentYear = new Date().getFullYear();

/** Coerces a react-hook-form field value (ISO string, Date, or empty) into a
 * valid Date, or undefined when absent/unparseable. Shared by the trigger
 * label, `selected`, and `defaultMonth` to avoid duplicated nested ternaries. */
function parseFieldDate(value: unknown): Date | undefined {
  let candidate: Date | null = null;
  if (typeof value === "string" && value) {
    candidate = new Date(value);
  } else if (value instanceof Date) {
    candidate = value;
  }
  if (!candidate || Number.isNaN(candidate.getTime())) {
    return undefined;
  }
  return candidate;
}

interface FormDateNavProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  disabled?: boolean;
  disabledDates?: Date[] | ((date: Date) => boolean);
  disablePastAndToday?: boolean;
  disableTodayAndFuture?: boolean;
  className?: string;
  showError?: boolean;
  required?: boolean;
  /** Extra years past the current one the picker can navigate to. */
  maxYearOffset?: number;
}

export function FormDateNav<T extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Select a date",
  disabled = false,
  disabledDates,
  disablePastAndToday = false,
  disableTodayAndFuture = false,
  className,
  showError = true,
  required = false,
  maxYearOffset = 0,
}: Readonly<FormDateNavProps<T>>) {
  const [open, setOpen] = React.useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          <FieldLabel className="gap-1">
            {label} {required && <span className="text-rejected">*</span>}
          </FieldLabel>

          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                preset="c"
                disabled={disabled}
                className={cn(
                  "text-muted-foreground hover:bg-accent hover:text-foreground w-full justify-start font-normal active:bg-transparent",
                  field.value && "text-accent-6",
                  fieldState.invalid && "border-destructive",
                )}
                data-invalid={fieldState.invalid}
                startIcon={<CalendarIcon />}
              >
                {(() => {
                  const parsed = parseFieldDate(field.value);
                  return parsed ? format(parsed, "dd-MM-yyyy") : placeholder;
                })()}
              </Button>
            </PopoverTrigger>

            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="start"
            >
              {/* captionLayout="dropdown" gives shadcn's built-in month/year dropdowns */}
              <Calendar
                mode="single"
                captionLayout="dropdown"
                startMonth={new Date(currentYear - 100, 0)}
                endMonth={new Date(currentYear + maxYearOffset, 11)}
                selected={parseFieldDate(field.value)}
                defaultMonth={parseFieldDate(field.value)}
                onSelect={(date) => {
                  if (!date) {
                    return;
                  }
                  // Normalize to midnight UTC and store as ISO string "YYYY-MM-DDT00:00:00.000Z"
                  const normalized = new Date(
                    Date.UTC(
                      date.getFullYear(),
                      date.getMonth(),
                      date.getDate(),
                    ),
                  );
                  field.onChange(normalized.toISOString());
                  setOpen(false);
                }}
                disabled={(date) => {
                  if (disablePastAndToday) {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    if (date <= today) {
                      return true;
                    }
                  }
                  if (disableTodayAndFuture) {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    if (date >= today) {
                      return true;
                    }
                  }
                  if (disabledDates) {
                    if (Array.isArray(disabledDates)) {
                      return disabledDates.some(
                        (d) => d.getTime() === date.getTime(),
                      );
                    }
                    if (typeof disabledDates === "function") {
                      return disabledDates(date);
                    }
                  }
                  return false;
                }}
              />
            </PopoverContent>
          </Popover>

          {showError && fieldState.invalid && (
            <FieldError errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}
