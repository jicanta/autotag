import React, { createContext, useContext } from "react";
import clsx from "clsx";

type TabsContextValue = {
  value: string;
  onValueChange: (val: string) => void;
};

const TabsContext = createContext<TabsContextValue | null>(null);

interface TabsProps {
  value: string;
  onValueChange: (val: string) => void;
  children: React.ReactNode;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ value, onValueChange, children, className }) => (
  <TabsContext.Provider value={{ value, onValueChange }}>
    <div className={className}>{children}</div>
  </TabsContext.Provider>
);

export const TabsList: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, children, ...props }) => (
  <div className={clsx("inline-flex rounded-lg border border-border bg-accent p-1", className)} {...props}>
    {children}
  </div>
);

interface TriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger: React.FC<TriggerProps> = ({ value, className, children, ...props }) => {
  const ctx = useContext(TabsContext);
  if (!ctx) return null;
  const active = ctx.value === value;

  return (
    <button
      className={clsx(
        "px-3 py-2 rounded-md transition-colors",
        active ? "bg-card border border-border shadow-sm" : "text-muted-foreground hover:bg-accent",
        className
      )}
      onClick={() => ctx.onValueChange(value)}
      {...props}
    >
      {children}
    </button>
  );
};

interface ContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent: React.FC<ContentProps> = ({ value, className, children, ...props }) => {
  const ctx = useContext(TabsContext);
  if (!ctx || ctx.value !== value) return null;
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
};
