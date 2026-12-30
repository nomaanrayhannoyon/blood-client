"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "asChild"> {
  variant?: "default" | "secondary" | "outline" | "danger" | "ghost";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      href,
      type,
      ...props
    },
    ref
  ) => {
    const variants: Record<string, string> = {
      default:
        "bg-[var(--deep-green)] text-white hover:bg-[var(--emerald-green)]",
      secondary:
        "bg-white text-[var(--deep-green)] border border-[var(--deep-green)] hover:bg-[var(--deep-green)] hover:text-white",
      outline:
        "text-[var(--deep-green)] border border-[var(--deep-green)]/40 bg-white hover:border-[var(--emerald-green)] hover:text-[var(--emerald-green)]",
      danger:
        "bg-[var(--blood-red)] text-white hover:bg-[#c9353a]",
      ghost:
        "text-[var(--deep-green)] hover:bg-[var(--emerald-green)]/10",
    };

    const sizeStyles: Record<string, string> = {
      default: "px-6 py-2.5",
      sm: "px-3.5 py-1.5 text-xs",
      lg: "px-8 py-3.5 text-base",
    };

    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--emerald-green)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
      variants[variant],
      sizeStyles[size],
      className
    );

    if (href || (asChild && (props as any).href)) {
      const linkHref = href || (props as any).href;
      const { href: _href, ...anchorProps } = props as any;
      return <Link href={linkHref} className={classes} ref={ref as any} {...anchorProps} />;
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type || "button"}
        className={classes}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
