import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/custom/button";
import { cn } from "@/src/lib/utils";

interface NumberStepperProps {
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  value?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  className?: string;
}

export function NumberStepper({
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 0,
  value: controlledValue,
  onChange,
  disabled = false,
  className,
}: Readonly<NumberStepperProps>) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue ?? internalValue;

  const update = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    setInternalValue(clamped);
    onChange?.(clamped);
  };

  return (
    <div
      className={cn(
        "bg-background flex w-full items-center gap-2 rounded-md border px-1 py-1",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <Button
        type="button"
        preset="p"
        className="size-9 h-7 w-7 rounded-sm p-0"
        onClick={() => update(value - step)}
        disabled={disabled || value <= min}
      >
        <Minus size={14} />
      </Button>

      <span className="w-full text-center text-sm select-none">{value}</span>

      <Button
        type="button"
        preset="p"
        className="size-9 h-7 w-7 rounded-sm p-0"
        onClick={() => update(value + step)}
        disabled={disabled || value >= max}
      >
        <Plus size={14} />
      </Button>
    </div>
  );
}
