import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/src/lib/utils";
import type { BadgeProps } from "@/types/ui/badge-props";

import { badgeVariants } from "./badgeVariants";

const TINT_FILL = "10%";

export const Badge = ({
  className,
  variant,
  color,
  style,
  asChild = false,
  icon: Icon,
  children,
  ...props
}: Readonly<BadgeProps>) => {
  const Comp = asChild ? Slot : "span";

  // Arbitrary colours (a shift category's hex, a theme var) can't be Tailwind
  // classes, so the tint goes inline. A caller-supplied `style` still wins.
  const tintStyle =
    variant === "tint" && color
      ? {
          color,
          backgroundColor: `color-mix(in srgb, ${color} ${TINT_FILL}, transparent)`,
        }
      : undefined;

  // `Slot` forwards to the caller's single child, so the icon can only be
  // prepended when the badge renders its own span.
  const showIcon = Icon && !asChild;

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      style={tintStyle ? { ...tintStyle, ...style } : style}
      {...props}
    >
      {showIcon ? (
        <>
          <Icon aria-hidden="true" />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  );
};
