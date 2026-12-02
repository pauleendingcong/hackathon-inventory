"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon, Minus } from "lucide-react";

import { cn } from "@/src/lib/utils";

/**
 * variant:
 *  - 'default'        — standard filled checkbox (bg-primary-1 when checked)
 *  - 'outline-check'  — transparent bg, primary-1 border + icon (used for the
 *                       parent-only and custom/partial states in collapsible rows)
 *  - 'shift-category' — shift-category-specific: transparent bg with primary-1
 *                       icon/border only when checked/indeterminate; when
 *                       unchecked the border stays the same as the default
 *                       (border-input). Used exclusively in shift category rows
 *                       so other pages are unaffected.
 */
type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  variant?: "default" | "outline-check" | "shift-category";
};

function Checkbox({ className, variant = "default", ...props }: CheckboxProps) {
  const isOutline = variant === "outline-check";
  const isShiftCategory = variant === "shift-category";

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // ── base ──────────────────────────────────────────────────────────
        "peer size-4 shrink-0 cursor-pointer rounded-sm border shadow-xs transition-shadow outline-none",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        "disabled:cursor-not-allowed disabled:opacity-50",

        // ── outline-check variant (transparent bg, primary-1 accent always) ─
        isOutline && [
          "border-primary-1 bg-transparent",
          "data-[state=checked]:border-primary-1 data-[state=checked]:bg-transparent",
          "data-[state=indeterminate]:border-primary-1 data-[state=indeterminate]:bg-transparent",
        ],

        // ── shift-category variant ─────────────────────────────────────────
        // Unchecked: same neutral border as default (border-input), no fill
        // Checked / indeterminate: transparent bg, primary-1 border + icon
        isShiftCategory && [
          "border-input dark:bg-input/30 bg-transparent",
          "data-[state=checked]:border-primary-1 data-[state=checked]:bg-transparent",
          "data-[state=indeterminate]:border-primary-1 data-[state=indeterminate]:bg-transparent",
        ],

        // ── default variant (filled) ───────────────────────────────────────
        !isOutline &&
          !isShiftCategory && [
            "border-input dark:bg-input/30",
            "data-[state=checked]:bg-primary-1 data-[state=checked]:border-primary-1 data-[state=checked]:text-primary-foreground",
            "dark:data-[state=checked]:bg-primary-1",
            "data-[state=indeterminate]:bg-primary-1 data-[state=indeterminate]:border-primary-1 data-[state=indeterminate]:text-primary-foreground",
          ],

        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={cn(
          "grid place-content-center transition-none",
          // outline-check and shift-category: icon uses primary-1 colour
          isOutline || isShiftCategory ? "text-primary-1" : "text-current",
        )}
      >
        {props.checked === "indeterminate" ? (
          <Minus className="size-3.5" strokeWidth={3} />
        ) : (
          <CheckIcon className="size-3.5" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
export type { CheckboxProps };
