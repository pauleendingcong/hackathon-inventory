// components/ui/number-input.tsx
"use client";

import { Button } from "@/components/custom/button";
import { Input } from "@/src/app/components/ui/input";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  id?: string;
}

export function NumberInput({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  className,
  id,
}: Readonly<NumberInputProps>) {
  const handleIncrement = () => {
    const newValue = Math.min(value + step, max);
    onChange(newValue);
  };

  const handleDecrement = () => {
    const newValue = Math.max(value - step, min);
    onChange(newValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;

    // Allow empty string for better UX while typing
    if (inputValue === "") {
      onChange(min);
      return;
    }

    // Only allow numbers
    const numericValue = inputValue.replaceAll(/\D/g, "");

    if (numericValue === "") {
      return;
    }

    const parsedValue = Number.parseInt(numericValue, 10);

    // Clamp between min and max
    if (!Number.isNaN(parsedValue)) {
      const clampedValue = Math.min(Math.max(parsedValue, min), max);
      onChange(clampedValue);
    }
  };

  const handleBlur = () => {
    // Ensure value is within bounds on blur
    if (value < min) {
      onChange(min);
    }
    if (value > max) {
      onChange(max);
    }
  };

  return (
    <div
      className={cn(
        "border-input flex h-9 items-center rounded-md border",
        className,
      )}
    >
      <Button
        onClick={handleDecrement}
        preset="p"
        className="hover:bg-accent text-accent-4 size-9 h-full w-8 rounded-none rounded-l-md border-none p-0"
        disabled={value <= min}
        type="button"
      >
        <Minus size={14} />
      </Button>

      <Input
        id={id}
        type="text"
        inputMode="numeric"
        value={value}
        onChange={handleInputChange}
        onBlur={handleBlur}
        className="text-normal-text h-full border-none text-center text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
      />

      <Button
        onClick={handleIncrement}
        preset="p"
        className="hover:bg-accent text-accent-4 size-9 h-full w-8 rounded-none rounded-r-md border-none p-0"
        disabled={value >= max}
        type="button"
      >
        <Plus size={14} />
      </Button>
    </div>
  );
}
