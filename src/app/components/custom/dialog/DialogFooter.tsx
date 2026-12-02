"use client";

import * as React from "react";

import { cn } from "@/src/lib/utils";

export const DialogFooter = ({
  className,
  ...props
}: Readonly<React.ComponentProps<"div">>) => (
  <div
    data-slot="dialog-footer"
    className={cn("flex flex-row justify-end gap-2", className)}
    {...props}
  />
);
