import React from "react";
import clsx from "clsx";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
}

export const Progress: React.FC<ProgressProps> = ({ value, className, ...props }) => (
  <div className={clsx("w-full h-2 bg-accent rounded-full overflow-hidden", className)} {...props}>
    <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${value}%` }} />
  </div>
);
