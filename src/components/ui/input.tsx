"use client";

import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: string;
  variant?: "default" | "outlined" | "underlined";
}

const ReactComponent = <ReactComponentRef extends HTMLInputElement = HTMLInputElement>({
  className,
  type = "text",
  variant = "default",
  ...props
}: InputProps & { className?: string }) => {
  const baseClasses = "w-full rounded-md border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 transition-colors";

  const variantClasses: Record<string, string> = {
    default: baseClasses,
    outlined: "border-0 pl-0 bg-transparent",
    underlined: "border-0 border-b-2 border-border",
  };

  return <input
    type={type}
    className={cn(baseClasses, variantClasses[variant], className)}
    {...props}
  >;
};

ReactComponent.displayName = "Input";

export { ReactComponent as Input };