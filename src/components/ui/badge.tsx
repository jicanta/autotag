import React from "react";
import clsx from "clsx";

type Variant = "default" | "secondary" | "outline" | "destructive";

const variantStyles: Record<Variant, string> = {
  default: "bg-primary text-primary-foreground",
  secondary: "bg-muted text-foreground",
  outline: "border border-border text-foreground",
  destructive: "bg-destructive text-white",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = "default", className, ...props }) => (
  <span
    className={clsx(
      "inline-flex items-center px-2 py-1 rounded-full text-sm font-medium",
      variantStyles[variant],
      className
    )}
    {...props}
  >
    {children}
  </span>
);
