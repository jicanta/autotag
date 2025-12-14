import React from "react";
import clsx from "clsx";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card: React.FC<CardProps> = ({ className, children, ...props }) => (
  <div
    className={clsx("bg-card border border-border rounded-lg card-shadow", className)}
    {...props}
  >
    {children}
  </div>
);
