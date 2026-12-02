"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn } from "@/src/lib/utils";
import type { DialogContentProps } from "@/types/ui/dialog-props";

import { DialogOverlay } from "./DialogOverlay";
import { DialogPortal } from "./DialogPortal";

export const DialogContent = ({
  className,
  children,
  showCloseButton = true,
  onInteractOutside,
  ...props
}: Readonly<DialogContentProps>) => (
  <DialogPortal data-slot="dialog-portal">
    <DialogOverlay />
    <DialogPrimitive.Content
      data-slot="dialog-content"
      className={cn(
        "bg-accent-1 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 border-accent-3 fixed top-[50%] left-[50%] z-50 grid max-h-[85%] w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-5 overflow-y-auto rounded-lg border p-7.5 shadow-lg duration-200 sm:max-w-1/2",
        className,
      )}
      onInteractOutside={onInteractOutside ?? ((e) => e.preventDefault())}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close
          data-slot="dialog-close"
          className="text-accent-6 hover:text-accent-5 absolute top-8 right-8 cursor-pointer rounded-xs transition-colors focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 2xl:[&_svg:not([class*='size-'])]:size-5"
        >
          <XIcon />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </DialogPortal>
);
