"use client";

import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "danger";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
}

const ReactComponent = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Component = asChild ? "button" : "button";
    
    const variants: Record<string, string> = {
      default: "bg-[var(--deep-green)] text-white",
      secondary: "bg-white text-[var(--deep-green)] border border-[var(--deep-green)]",
      outline: "text-[var(--deep-green)] border border-[var(--deep-green)]",
      danger: "bg-[var(--blood-red)] text-white",
    };

    const sizeStyles: Record<string, string> = {
      default: "px-6 py-3",
      sm: "px-4 py-2",
      lg: "px-8 py-4",
    };

    return (
      <Component
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md text-sm font-medium",
          variants[variant],
          sizeStyles[size],
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
          className
        )}
        {...props}
      />
    );
  }
);

ReactComponent.displayName = "Button";

export { ReactComponent as Button };