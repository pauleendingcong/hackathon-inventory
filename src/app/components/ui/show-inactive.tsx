"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/src/app/components/ui/label";

interface ShowInactiveToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
}

export function ShowInactiveToggle({
  checked,
  onCheckedChange,
  disabled = false,
  id = "show-inactive",
}: Readonly<ShowInactiveToggleProps>) {
  return (
    <div className="border-input bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 inline-flex h-9 items-center gap-2 rounded-md border px-4 py-2 shadow-xs">
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
      />
      <Label htmlFor={id} className="text-accent-6 cursor-pointer font-normal">
        <span className="text-normal-text">Show Inactive</span>
      </Label>
    </div>
  );
}
