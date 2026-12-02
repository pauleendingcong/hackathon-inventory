import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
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
  CommandSeparator,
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

interface ComboboxGroupOption {
  groupLabel: string;
  options: ComboboxOption[];
}

interface FormComboboxGroupProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  groups: ComboboxGroupOption[];
  disabled?: boolean;
  className?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
}

export function FormComboboxGroup<T extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Select an option...",
  searchPlaceholder = "Search...",
  emptyMessage = "No results found.",
  groups,
  disabled = false,
  className,
  onValueChange,
  required,
}: Readonly<FormComboboxGroupProps<T>>) {
  const [open, setOpen] = React.useState(false);

  // Flatten all options for finding the selected label
  const allOptions = React.useMemo(
    () => groups.flatMap((group) => group.options),
    [groups],
  );

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => {
        const handleSelect = (key: string) => {
          field.onChange(key);
          onValueChange?.(key);
          setOpen(false);
        };

        return (
          <div className={cn("flex flex-col gap-2", className)}>
            <label className="text-accent-6 text-base leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {label} {required && <span className="text-rejected">*</span>}
            </label>
            <Popover open={open} onOpenChange={setOpen} modal>
              <PopoverTrigger asChild>
                <Button
                  preset="c"
                  aria-haspopup="listbox"
                  aria-expanded={open}
                  disabled={disabled}
                  className={cn(
                    "w-full justify-between",
                    !field.value && "text-muted-foreground",
                  )}
                >
                  {field.value
                    ? allOptions.find((option) => option.key === field.value)
                        ?.label
                    : placeholder}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command>
                  <CommandInput placeholder={searchPlaceholder} />
                  <CommandList>
                    <CommandEmpty>{emptyMessage}</CommandEmpty>
                    {groups.map((group, groupIndex) => (
                      <React.Fragment key={group.groupLabel}>
                        <CommandGroup heading={group.groupLabel}>
                          {group.options.map((option) => (
                            <CommandItem
                              key={option.key}
                              value={option.label}
                              onSelect={handleSelect.bind(null, option.key)}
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
                        {groupIndex < groups.length - 1 && <CommandSeparator />}
                      </React.Fragment>
                    ))}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            {error && (
              <p className="text-destructive text-sm font-medium">
                {error.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
