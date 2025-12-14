import React from "react";
import clsx from "clsx";

interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Switch: React.FC<SwitchProps> = ({ className, ...props }) => (
  <label className="inline-flex items-center cursor-pointer">
    <input type="checkbox" className="sr-only" {...props} />
    <span
      className={clsx(
        "relative inline-flex h-6 w-10 items-center rounded-full border border-border transition-colors",
        props.checked ? "bg-primary" : "bg-input-background",
        className
      )}
    >
      <span
        className={clsx(
          "h-4 w-4 transform rounded-full bg-white shadow transition-transform",
          props.checked ? "translate-x-4" : "translate-x-1"
        )}
      />
    </span>
  </label>
);
