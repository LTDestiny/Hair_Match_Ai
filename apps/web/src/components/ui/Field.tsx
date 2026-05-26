import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Field({ label, className, ...props }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      <span>{label}</span>
      <input
        className={cn("focus-ring h-11 rounded-md border border-ink/15 bg-surface px-3 text-sm text-ink", className)}
        {...props}
      />
    </label>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

export function SelectField({ label, className, children, ...props }: SelectProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      <span>{label}</span>
      <select className={cn("focus-ring h-11 rounded-md border border-ink/15 bg-surface px-3 text-sm text-ink", className)} {...props}>
        {children}
      </select>
    </label>
  );
}
