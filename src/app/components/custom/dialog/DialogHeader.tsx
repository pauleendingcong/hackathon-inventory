"use client";

import * as React from "react";

import { cn } from "@/src/lib/utils";

export const DialogHeader = ({
  className,
  ...props
}: Readonly<React.ComponentProps<"div">>) => (
  <div
    data-slot="dialog-header"
    className={cn(
      "flex flex-col justify-center gap-6 text-center sm:text-left",
      className,
    )}
    {...props}
  />
);
