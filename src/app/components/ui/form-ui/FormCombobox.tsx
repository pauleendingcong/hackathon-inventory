import * as React from "react";
import { Check, ChevronDown, X } from "lucide-react";
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Button } from "@/components/custom/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/src/lib/utils";

interface ComboboxOption {
  key: string;
  label: string;
}

interface FormComboboxProps<T extends FieldValues> {
  control: Control<T>;
  startadornment?: React.ReactNode;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  options: ComboboxOption[];
  disabled?: boolean;
  className?: string;
  required?: boolean;
  /** Shows a clear ("x") button once a value is selected, letting the field
   * be reset back to empty. Off by default so existing callers are
   * unaffected — opt in for optional fields where clearing a prior
   * selection is a valid action (e.g. cancelling a queued assignment). */
  clearable?: boolean;
  /** Called after the clear button resets the field value, so callers can
   * reset any dependent fields (e.g. a paired start/end date). */
  onClear?: () => void;
}

export function FormCombobox<T extends FieldValues>({
  control,
  startadornment,
  name,
  label,
  placeholder = "Select an option...",
  searchPlaceholder = "Search...",
  emptyMessage = "No results found.",
  options,
  disabled = false,
  className,
  required = false,
  clearable = false,
  onClear,
}: Readonly<FormComboboxProps<T>>) {
  const [open, setOpen] = React.useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => {
        const showClear = clearable && Boolean(field.value) && !disabled;

        return (
          <div className={cn("flex flex-col gap-2.5", className)}>
            <label className="text-accent-6 text-medium-text text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-70 2xl:text-base">
              {label} {required && <span className="text-rejected">*</span>}
            </label>
            <div className="flex items-center gap-1.5">
              <Popover open={open} onOpenChange={setOpen} modal>
                <PopoverTrigger asChild>
                  <Button
                    preset="c"
                    aria-haspopup="listbox"
                    aria-expanded={open}
                    disabled={disabled}
                    className={cn(
                      "w-full min-w-0 flex-1 justify-between",
                      !field.value && "text-muted-foreground",
                      error && "border-destructive",
                    )}
                  >
                    <div className="text-accent-6 flex items-center">
                      {startadornment && (
                        <span className="text-muted-foreground mr-2 flex items-center [&>svg]:size-4">
                          {startadornment}
                        </span>
                      )}
                      {field.value
                        ? options.find((option) => option.key === field.value)
                            ?.label
                        : placeholder}
                    </div>
                    {!disabled && (
                      <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="w-[--radix-popover-trigger-width] p-0"
                >
                  <Command>
                    <CommandInput placeholder={searchPlaceholder} />
                    <CommandList>
                      <CommandEmpty>{emptyMessage}</CommandEmpty>
                      <CommandGroup>
                        {options.map((option) => (
                          <CommandItem
                            key={option.key}
                            value={option.label}
                            onSelect={() => {
                              field.onChange(option.key);
                              setOpen(false);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                field.value === option.key
                                  ? "opacity-100"
                                  : "opacity-0",
                              )}
                            />
                            {option.label}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              {showClear && (
                <Button
                  className="size-8 p-0"
                  type="button"
                  preset="c"
                  aria-label={`Clear ${label}`}
                  onClick={() => {
                    field.onChange("");
                    onClear?.();
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            {error && (
              <p className="text-destructive text-sm font-normal 2xl:text-base">
                {error.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
