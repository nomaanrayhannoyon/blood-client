"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, error, id, disabled, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);
    const inputId =
      id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--primary-text)] mb-1.5"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            disabled={disabled}
            className={cn(
              "w-full rounded-md border border-[var(--border)] bg-white pl-3 pr-10 py-2.5 text-sm text-[var(--primary-text)] placeholder:text-[var(--muted-gray)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald-green)] transition-colors disabled:opacity-50",
              error && "border-[var(--blood-red)] focus-visible:ring-[var(--blood-red)]",
              className
            )}
            {...props}
          />
          <button
            type="button"
            disabled={disabled}
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            aria-controls={inputId}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-[var(--muted-gray)] hover:text-[var(--deep-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald-green)] disabled:opacity-50"
          >
            {visible ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {error && <p className="text-xs text-[var(--blood-red)] mt-1">{error}</p>}
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";
