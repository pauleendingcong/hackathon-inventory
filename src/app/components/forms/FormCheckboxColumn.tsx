"use client";

import { Checkbox } from "@/components/custom/Checkbox";
import { Field, FieldLabel } from "@/components/custom/Field";
import { cn } from "@/src/lib/utils";
import { FormBase } from "./FormBase";
import { type FormControlFunction } from "./types";
import { toStringArray } from "./formValueHelpers";

export const FormCheckboxColumn: FormControlFunction = ({
  className,
  ...props
}) => {
  const LABEL_GAP_CLASS = "gap-4.5";
  return (
    <FormBase {...props} className={cn(LABEL_GAP_CLASS, className)}>
      {(field) => {
        const selected: string[] = toStringArray(field.value);

        const toggle = (key: string, checked: boolean) => {
          const newValue: string[] = checked
            ? [...selected, key]
            : selected.filter((item) => item !== key);

          // Sort the values based on the order defined in options
          // This ensures the values are always in canonical order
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

        const itemCount = field.options?.length ?? 0;
        const rowCount = Math.ceil(itemCount / 2);

        return (
          <div
            className="grid grid-cols-2 gap-2"
            style={{ gridTemplateRows: `repeat(${rowCount}, minmax(0, 1fr))` }}
          >
            {field.options?.map((option) => {
              const optionId = `${field.name}-${option.key}`;

              return (
                <Field
                  key={option.key}
                  orientation="horizontal"
                  className="gap-2"
                >
                  <Checkbox
                    id={optionId}
                    checked={selected.includes(option.key)}
                    onCheckedChange={(checked) =>
                      toggle(option.key, checked === true)
                    }
                    disabled={field.disabled}
                    className="data-[state=checked]:border-primary-1 data-[state=checked]:bg-primary-1 rounded border-2 2xl:size-5"
                  />
                  <FieldLabel
                    htmlFor={optionId}
                    className="text-body-medium-regular cursor-pointer"
                  >
                    {option.label}
                  </FieldLabel>
                </Field>
              );
            })}
          </div>
        );
      }}
    </FormBase>
  );
};
