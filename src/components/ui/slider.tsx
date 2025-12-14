import React from "react";
import clsx from "clsx";

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Slider: React.FC<SliderProps> = ({ className, ...props }) => (
  <input
    type="range"
    className={clsx(
      "w-full h-2 rounded-lg appearance-none bg-accent accent-primary",
      className
    )}
    {...props}
  />
);
