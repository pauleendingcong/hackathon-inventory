"use client";

import { Input } from "../input";
import { cn } from "@/src/lib/utils";
import { FormBase } from "./FormBase";
import { type FormControlFunction } from "./types";

export const FormNumberInput: FormControlFunction = ({
  startadornment,
  endadornment,
  ...props
}) => {
  return (
    <FormBase {...props}>
      {(field) => (
        <div className="relative">
          {/* LEFT ICON */}
          {startadornment && (
            <div className="text-muted-foreground absolute top-1/2 left-3 flex -translate-y-1/2 items-center [&>svg]:size-4">
              {startadornment}
            </div>
          )}

          {/* RIGHT ICON */}
          {endadornment && (
            <div className="text-muted-foreground absolute top-1/2 right-3 flex -translate-y-1/2 items-center [&>svg]:size-4">
              {endadornment}
            </div>
          )}

          <Input
            {...field}
            placeholder={field.placeholder}
            inputMode="numeric"
            pattern="[0-9]*"
            type="text" // important: text gives you full control
            disabled={field.disabled}
            onChange={(e) => {
              const raw = e.target.value;

              // Strip non-numeric characters
              const cleaned = raw.replaceAll(/\D/g, "");

              // Update RHF as a number or empty string if invalid
              field.onChange(cleaned === "" ? "" : Number(cleaned));
            }}
            className={cn(
              startadornment && "pl-9",
              endadornment && "pr-12",
              field.className,
            )}
          />
        </div>
      )}
    </FormBase>
  );
};
