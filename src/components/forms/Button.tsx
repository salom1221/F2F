import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand-forest text-white hover:bg-emerald-800 focus-visible:ring-brand-accent shadow-soft",
  secondary: "bg-brand-leaf/50 text-brand-forest ring-1 ring-emerald-200 hover:bg-brand-leaf focus-visible:ring-emerald-300",
  ghost: "bg-transparent text-brand-forest hover:bg-emerald-50 focus-visible:ring-emerald-200",
  danger: "bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-500",
};

export function Button({
  children,
  className,
  variant = "primary",
  fullWidth,
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
