"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const fieldClasses =
  "w-full rounded-md border border-[var(--border)] bg-white px-3 py-2.5 text-sm text-[var(--primary-text)] placeholder:text-[var(--muted-gray)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald-green)] transition-colors disabled:opacity-50";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, children, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium text-[var(--primary-text)] mb-1.5">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(fieldClasses, error && "border-[var(--blood-red)]", className)}
          {...props}
        >
          {children}
        </select>
        {error && <p className="text-xs text-[var(--blood-red)] mt-1">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-[var(--primary-text)] mb-1.5">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(fieldClasses, "min-h-[96px] resize-y", error && "border-[var(--blood-red)]", className)}
          {...props}
        />
        {error && <p className="text-xs text-[var(--blood-red)] mt-1">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("block text-sm font-medium text-[var(--primary-text)] mb-1.5", className)}
      {...props}
    />
  )
);
Label.displayName = "Label";

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]",
    inProgress: "bg-amber-100 text-amber-800",
    done: "bg-[var(--deep-green)]/15 text-[var(--deep-green)]",
    succeeded: "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]",
    active: "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]",
    canceled: "bg-[var(--blood-red)]/20 text-[var(--blood-red)]",
    failed: "bg-[var(--blood-red)]/20 text-[var(--blood-red)]",
    blocked: "bg-[var(--blood-red)]/20 text-[var(--blood-red)]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium",
        styles[status] || "bg-gray-100 text-gray-700"
      )}
    >
      {status}
    </span>
  );
}

export function LoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="min-h-[300px] flex flex-col items-center justify-center gap-3">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--emerald-green)]/25 border-t-[var(--emerald-green)]" />
      <span className="text-sm text-[var(--muted-gray)]">{message}</span>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-[var(--blood-red)]/30 bg-[var(--blood-red)]/10 p-4 text-sm text-[var(--blood-red)]">
      {message}
    </div>
  );
}
