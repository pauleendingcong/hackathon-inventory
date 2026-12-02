import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/src/lib/utils";
import { ButtonProps } from "@/src/app/types/ui/button-props";

import { buttonVariants } from "./buttonVariants";

/**
 * The shared button.
 *
 * `preset` is the only styling axis — Figma's Button A–O, plus P and Q for the
 * chromeless and link treatments the design system has never specced. Each
 * preset carries its own colour and its own box; a call site needing a
 * different box writes the geometry in `className`.
 */
export const Button = ({
  className,
  preset,
  asChild = false,
  startIcon,
  endIcon,
  children,
  ...props
}: Readonly<ButtonProps>) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ preset, className }))}
      {...props}
    >
      {/*
        The icons sit as direct children rather than inside a wrapper element:
        the button is itself the flex row Figma draws, so its own `gap` — 10px
        by default, 6px for L–N and 5px for F — is what separates icon from
        label. A wrapper would have to restate that per-preset gap, and
        `gap-[inherit]` is not a class Tailwind generates: arbitrary `gap`
        values are validated as lengths, so the keyword is silently dropped and
        the gap collapses.

        `Slot` forwards to a single child element, so the icon slots are only
        available when this renders its own `button`.
      */}
      {asChild ? (
        children
      ) : (
        <>
          {startIcon}
          {children}
          {endIcon}
        </>
      )}
    </Comp>
  );
};
