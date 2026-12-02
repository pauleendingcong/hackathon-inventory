import { cn } from "@/src/lib/utils";
import type { InputProps } from "@/types/ui/input-props";

import { inputVariants } from "./inputVariants";

export const Input = ({
  className,
  type,
  variant,
  ...props
}: Readonly<InputProps>) => (
  <input
    type={type}
    data-slot="input"
    className={cn(inputVariants({ variant }), className)}
    {...props}
  />
);
