"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/src/lib/utils";
import { FormBase } from "./FormBase";
import { type FormControlFunction } from "./types";
import { toStringArray } from "./formValueHelpers";

export const FormCheckboxGroup: FormControlFunction = (props) => {
  return (
    <FormBase {...props}>
      {(field) => {
        const selected: string[] = toStringArray(field.value);

        const toggle = (key: string, checked: boolean) => {
          const newValue: string[] = checked
            ? [...selected, key]
            : selected.filter((item) => item !== key);

          // Sort the values based on the order defined in options
          // This ensures the values are always in canonical order (e.g., Mon-Sun for days)
          if (field.options && newValue.length > 0) {
            const optionOrder = field.options.map((opt) => opt.key);
            newValue.sort((a, b) => {
              const indexA = optionOrder.indexOf(a);
              const indexB = optionOrder.indexOf(b);
              return indexA - indexB;
            });
          }

          field.onChange(newValue);
        };

        return (
          <div className="flex flex-col rounded-lg border">
            <div className="bg-accent-2 grid grid-cols-7 place-items-center rounded-t-lg border-b">
              {field.options?.map((option, idx) => (
                <div
                  key={option.key}
                  className={cn(
                    "text-body-medium-regular text-accent-6 p-2",
                    idx % 2 === 1 && "w-full border-r border-l text-center",
                  )}
                >
                  {option.label}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 place-items-center gap-3 px-1 py-4">
              {field.options?.map((option) => {
                const isChecked = selected.includes(option.key);

                return (
                  <Checkbox
                    id={`${field.name}-${option.key}`}
                    key={option.key}
                    checked={isChecked}
                    onCheckedChange={(checked) =>
                      toggle(option.key, checked === true)
                    }
                    disabled={field.disabled}
                    className="data-[state=checked]:border-primary-1 data-[state=checked]:bg-primary-1 rounded border-2 2xl:size-5"
                  />
                );
              })}
            </div>
          </div>
        );
      }}
    </FormBase>
  );
};
