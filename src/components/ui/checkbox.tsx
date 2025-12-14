import React from "react";
import clsx from "clsx";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Checkbox: React.FC<CheckboxProps> = ({ className, ...props }) => (
  <label className="inline-flex items-center">
    <input
      type="checkbox"
      className={clsx("size-4 rounded border border-border accent-primary", className)}
      {...props}
    />
  </label>
);
