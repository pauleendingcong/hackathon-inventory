"use client";

import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import dynamic from "next/dynamic";
import { cn } from "@/src/lib/utils";
import { FormBase } from "./FormBase";
import { type FormControlFunction } from "./types";

// Dynamically import Input with ssr: false to prevent hydration mismatches
// caused by browser extensions (e.g. 1Password, LastPass) injecting attributes
// like `fdprocessedid` into <input> elements before React hydrates.
const Input = dynamic(() => import("../input").then((m) => m.Input), {
  ssr: false,
});

export const FormInput: FormControlFunction = ({
  startadornment,
  endadornment,
  ...props
}) => {
  const isPassword = props.type === "password";
  const [showPassword, setShowPassword] = useState(false);
  const passwordInputType = showPassword ? "text" : "password";
  const inputType = isPassword ? passwordInputType : props.type;
  const onKeyDownFn = props.onKeyDownFn;
  return (
    <FormBase {...props} className="w-full">
      {(field) => (
        <div className="relative">
          {/* LEFT ICON / PREFIX */}
          {startadornment && (
            <div className="text-muted-foreground absolute top-1/2 left-3 flex -translate-y-1/2 items-center [&>svg]:size-4">
              {startadornment}
            </div>
          )}

          {/* RIGHT SUFFIX */}
          {endadornment && (
            <div className="absolute top-1/2 right-3 flex -translate-y-1/2 items-center [&>svg]:size-4">
              {endadornment}
            </div>
          )}

          <Input
            {...field}
            placeholder={field.placeholder}
            type={inputType}
            disabled={field.disabled}
            className={cn(
              startadornment && "pl-9",
              endadornment && "pr-12",
              field.className,
              "text-accent-6",
            )}
            onKeyDown={onKeyDownFn}
          />
          {/* eye icon */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-muted-foreground absolute top-1/2 right-2 -translate-y-1/2"
            >
              {showPassword ? <Eye size={16} /> : <EyeClosed size={16} />}
            </button>
          )}
        </div>
      )}
    </FormBase>
  );
};
