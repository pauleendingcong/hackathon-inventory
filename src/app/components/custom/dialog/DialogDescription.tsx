"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { cn } from "@/src/lib/utils";

export const DialogDescription = ({
  className,
  ...props
}: Readonly<React.ComponentProps<typeof DialogPrimitive.Description>>) => (
  <DialogPrimitive.Description
    data-slot="dialog-description"
    className={cn("text-muted-foreground text-sm 2xl:text-base", className)}
    {...props}
  />
);
