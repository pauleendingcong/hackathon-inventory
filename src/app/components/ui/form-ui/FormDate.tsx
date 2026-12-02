"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Button } from "@/components/custom/button";
import { Calendar } from "../calendar";
import { cn } from "@/src/lib/utils";
import { FormBase } from "./FormBase";
import { type FormControlFunction } from "./types";

export const FormDate: FormControlFunction = (props) => {
  const [open, setOpen] = useState(false);

  return (
    <FormBase {...props}>
      {(field) => (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild disabled={field.disabled}>
            <Button
              preset="c"
              disabled={field.disabled}
              className={cn(
                "w-full justify-start font-normal active:bg-transparent",
                field.value ? "text-accent-6" : "text-muted-foreground",
                field["aria-invalid"] && "border-destructive",
              )}
              data-invalid={field["aria-invalid"]}
            >
              <span className="text-muted-foreground mr-2 flex items-center [&>svg]:size-4">
                <CalendarIcon />
              </span>
              {field.value
                ? format(field.value, "dd-MM-yyyy")
                : field.placeholder || "Select a date"}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={field.value}
              onSelect={(date) => {
                if (!date) {
                  return;
                }

                field.onChange(date);
                setOpen(false); // Close popover after date selection
              }}
              disabled={(date) => {
                if (props.disabledDates) {
                  if (Array.isArray(props.disabledDates)) {
                    return props.disabledDates.some(
                      (disabledDate) =>
                        disabledDate.getTime() === date.getTime(),
                    );
                  }
                  if (typeof props.disabledDates === "function") {
                    return props.disabledDates(date);
                  }
                }
                return false;
              }}
            />
          </PopoverContent>
        </Popover>
      )}
    </FormBase>
  );
};
