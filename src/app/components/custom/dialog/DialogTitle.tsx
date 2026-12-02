"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { cn } from "@/src/lib/utils";

export const DialogTitle = ({
  className,
  ...props
}: Readonly<React.ComponentProps<typeof DialogPrimitive.Title>>) => (
  <DialogPrimitive.Title
    data-slot="dialog-title"
    className={cn("text-accent-6 text-ui-layout-modal", className)}
    {...props}
  />
);
