"use client";

import { cn } from "@/lib/utils";

export interface CardProps {
  className?: string;
  children: React.ReactNode;
}

const ReactComponent = <React.CardProps>({ className, children }: CardProps) => {
  return (
    <div className={cn("rounded-lg border border-border/50 bg-[var(--card)] shadow-card", className)}>
      {children}
    </div>
  );
};

ReactComponent.displayName = "Card";

export { ReactComponent as Card };