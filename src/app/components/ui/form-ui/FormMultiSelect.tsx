"use client";

import { useState } from "react";
import { ChevronsUpDown, Check, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Button } from "@/components/custom/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "../command";
import { Badge } from "../badge";
import { cn } from "@/src/lib/utils";
import { FormBase } from "./FormBase";
import { type FormControlFunction } from "./types";

export const FormMultiSelect: FormControlFunction = ({
  startadornment,
  ...props
}) => {
  const [open, setOpen] = useState(false);

  return (
    <FormBase {...props}>
      {(field) => {
        const rawSelected = field.value;
        const normalize = (item: unknown) => {
          if (item == null) {
            return "";
          }
          if (typeof item === "string") {
            return item;
          }
          if (typeof item === "number") {
            return String(item);
          }
          if (typeof item === "object") {
            if ("_id" in item) {
              return String((item as Record<string, unknown>)._id);
            }
            if ("id" in item) {
              return String((item as Record<string, unknown>).id);
            }
            return String(item);
          }
          return String(item);
        };

        const toRawArray = (value: unknown): unknown[] => {
          if (Array.isArray(value)) {
            return value;
          }
          return value ? [value] : [];
        };
        const selected: string[] = toRawArray(rawSelected).map((item) =>
          normalize(item),
        );

        const toggleOption = (optionKey: string) => {
          const isSelected = selected.includes(optionKey);
          let newValue: string[];

          if (isSelected) {
            newValue = selected.filter((item) => item !== optionKey);
          } else if (
            props.maxSelections &&
            selected.length >= props.maxSelections
          ) {
            // Check maxSelections limit
            // For maxSelections=1, replace entirely with new selection.
            // For maxSelections>1, keep most recent selections.
            newValue =
              props.maxSelections === 1
                ? [optionKey]
                : [...selected.slice(-(props.maxSelections - 1)), optionKey];
          } else {
            newValue = [...selected, optionKey];
          }

          field.onChange(newValue);
        };

        const removeOption = (optionKey: string) => {
          const newValue = selected.filter((item) => item !== optionKey);
          field.onChange(newValue);
        };

        // Check if we can add more items
        const canAddMore =
          !props.maxSelections || selected.length < props.maxSelections;

        // Truncate label if too long
        const truncateLabel = (label: string, maxLength: number = 18) => {
          if (label.length <= maxLength) {
            return label;
          }
          return `${label.slice(0, Math.max(0, maxLength))}...`;
        };

        const renderTriggerContent = () => {
          if (selected.length === 0) {
            return (
              <span className="truncate">
                {field.placeholder || "Select options..."}
              </span>
            );
          }

          if (selected.length === 1) {
            // Show single selection as badge
            const option = props.options?.find(
              (opt) => opt.key === selected[0],
            );
            return (
              <Badge
                variant="secondary"
                className="hover:bg-secondary text-accent-3 max-w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  removeOption(selected[0]);
                }}
              >
                <span
                  className="text-accent-6 text-caption truncate"
                  title={option?.label}
                >
                  {truncateLabel(option?.label ?? "", 30)}
                </span>
                <X className="text-accent-6 ml-1 size-3.25 shrink-0" />
              </Badge>
            );
          }

          // Show count for multiple selections
          return (
            <span className="text-sm font-medium">
              {selected.length} selected
            </span>
          );
        };

        return (
          <Popover open={open} onOpenChange={setOpen} modal>
            <PopoverTrigger asChild disabled={field.disabled}>
              <Button
                preset="c"
                aria-haspopup="listbox"
                aria-expanded={open}
                disabled={field.disabled}
                className={cn(
                  "hover:bg-accent hover:text-foreground relative h-9 w-full justify-between font-normal",
                  field["aria-invalid"] && "border-destructive",
                  selected.length === 0 && "text-muted-foreground",
                  props.className,
                )}
                data-invalid={field["aria-invalid"]}
              >
                <div className="flex min-h-6 flex-1 flex-wrap items-center gap-1 overflow-hidden pr-2">
                  {startadornment && (
                    <span className="text-muted-foreground mr-1 flex shrink-0 items-center [&>svg]:size-4">
                      {startadornment}
                    </span>
                  )}
                  {renderTriggerContent()}
                </div>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-(--radix-popover-trigger-width) p-0"
              align="start"
              side="top"
              sideOffset={4}
            >
              <Command>
                <CommandInput placeholder="Search options..." />
                <CommandEmpty>No option found.</CommandEmpty>
                <CommandGroup className="max-h-64 overflow-auto">
                  {props.options?.map((option) => {
                    const isSelected = selected.includes(option.key);
                    // For maxSelections=1, don't disable other options - allow replacement
                    const isDisabled =
                      !isSelected && !canAddMore && props.maxSelections !== 1;

                    return (
                      <CommandItem
                        key={option.key}
                        value={option.label}
                        onSelect={() => !isDisabled && toggleOption(option.key)}
                        disabled={isDisabled}
                        className={cn(
                          "relative flex cursor-pointer items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm duration-200",
                          "hover:bg-accent hover:text-primary-1",
                          isSelected && "bg-accent text-foreground",
                          isDisabled && "cursor-not-allowed opacity-50",
                          option.className,
                        )}
                      >
                        <span className="flex size-3.5 shrink-0 items-center justify-center">
                          {isSelected && (
                            <Check className="text-foreground size-4" />
                          )}
                        </span>

                        <span className="truncate" title={option.label}>
                          {option.label}
                        </span>
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </Command>
              {selected.length > 0 && (
                <div className="border-t p-2">
                  <div className="flex flex-wrap gap-1">
                    {selected.map((key) => {
                      const option = props.options?.find(
                        (opt) => opt.key === key,
                      );
                      return (
                        <Badge
                          key={key}
                          variant="secondary"
                          className="hover:bg-secondary text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeOption(key);
                          }}
                        >
                          <span
                            className="max-w-37.5 truncate"
                            title={option?.label}
                          >
                            {truncateLabel(option?.label ?? "", 20)}
                          </span>
                          <X className="ml-1 h-3 w-3 shrink-0" />
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              )}
            </PopoverContent>
          </Popover>
        );
      }}
    </FormBase>
  );
};
