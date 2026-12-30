"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "outlined" | "underlined";
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", variant = "default", label, error, id, ...props }, ref) => {
    const baseClasses =
      "w-full rounded-md border border-[var(--border)] bg-white px-3 py-2.5 text-sm text-[var(--primary-text)] placeholder:text-[var(--muted-gray)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald-green)] transition-colors disabled:opacity-50";

    const variantClasses: Record<string, string> = {
      default: baseClasses,
      outlined: "border-0 pl-0 bg-transparent",
      underlined: "border-0 border-b-2 border-[var(--border)] rounded-none",
    };

    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-[var(--primary-text)] mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={cn(
            variantClasses[variant],
            error && "border-[var(--blood-red)] focus-visible:ring-[var(--blood-red)]",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-[var(--blood-red)] mt-1">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Textarea, Select, Label } from "./form-controls";
