import React from "react";
import clsx from "clsx";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select: React.FC<SelectProps> = ({ className, children, ...props }) => (
  <select
    className={clsx(
      "w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground focus:border-primary",
      className
    )}
    {...props}
  >
    {children}
  </select>
);

export const SelectOption: React.FC<React.OptionHTMLAttributes<HTMLOptionElement>> = ({ children, ...props }) => (
  <option {...props}>{children}</option>
);
