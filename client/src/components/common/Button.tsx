import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-500 shadow-sm dark:hover:bg-brand-500",
  secondary:
    "bg-white text-slate-900 border border-slate-300 hover:bg-surface-light dark:border-mint-500/25 dark:bg-surface-carbon dark:text-slate-100 dark:hover:border-mint-400/40 dark:hover:bg-slate-900",
  ghost:
    "bg-transparent text-slate-700 hover:bg-surface-light dark:text-slate-200 dark:hover:bg-slate-800/80",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-lg font-semibold",
    md: "px-4 py-2.5 text-sm rounded-xl font-semibold",
    lg: "px-6 py-3 text-base rounded-xl font-semibold",
  };
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center font-sans transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none dark:focus-visible:ring-offset-surface-carbon",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
