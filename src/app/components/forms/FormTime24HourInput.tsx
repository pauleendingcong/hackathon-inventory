"use client";

import { Clock } from "lucide-react";
import { Input } from "@/components/custom/input";
import { cn } from "@/src/lib/utils";
import { formatTo24Hour } from "@/lib/utils/formatTo24Hour";
import { FormBase } from "./FormBase";
import { type FormControlFunction } from "./types";

export const FormTime24HourInput: FormControlFunction = (props) => {
  return (
    <FormBase {...props}>
      {(field) => (
        <div className="relative">
          {/* Clock sits where FormInput renders its startadornment, so the two
              controls line up when they share a row. */}
          <div className="text-muted-foreground absolute top-1/2 left-3 flex -translate-y-1/2 items-center [&>svg]:size-4">
            <Clock />
          </div>

          <Input
            {...field}
            placeholder={field.placeholder}
            maxLength={5}
            type="text"
            disabled={field.disabled}
            variant={field.variant}
            className={cn("pl-9", field.className)}
            onChange={(e) => {
              const raw = e.target.value;

              // keep only digits
              const cleaned = raw.replaceAll(/\D/g, "");

              // format to 24-hour HH:mm string
              const formatted = formatTo24Hour(cleaned);

              field.onChange(formatted);
            }}
          />
        </div>
      )}
    </FormBase>
  );
};
