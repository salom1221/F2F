import type { InputHTMLAttributes } from "react";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Checkbox({ label, id, ...props }: CheckboxProps) {
  const checkboxId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="flex items-center gap-3 text-sm text-slate-700" htmlFor={checkboxId}>
      <input
        id={checkboxId}
        type="checkbox"
        className="h-4 w-4 rounded border-emerald-300 text-brand-forest focus:ring-brand-accent"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}
