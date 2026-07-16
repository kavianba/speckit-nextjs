import type { InputHTMLAttributes } from "react";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Checkbox({ label, className = "", ...props }: CheckboxProps) {
  return (
    <label className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-900 transition ${className}`}>
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
        {...props}
      />
      {label ? <span>{label}</span> : null}
    </label>
  );
}
