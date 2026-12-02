import { cva } from "class-variance-authority";

import { cn } from "@/src/lib/utils";

export const badgeVariants = cva(
  cn(
    // Layout & positioning
    "inline-flex items-center justify-center w-fit shrink-0 gap-1",

    // Shape & sizing
    "rounded-full border px-2.5 py-1 overflow-hidden",

    // Typography
    "text-body-small-regular font-medium whitespace-nowrap",

    // Icon handling (direct SVG children)
    "[&>svg]:size-3 [&>svg]:pointer-events-none",
  ),
  {
    variants: {
      variant: {
        default: cn(
          "border-transparent bg-primary text-primary-foreground",
          "[a&]:hover:bg-primary/90", // hover only applies when rendered as <a>
        ),
        outline: "",
        /** Single-colour badge — both colours come from `color`, see `Badge`. */
        tint: "border-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);
