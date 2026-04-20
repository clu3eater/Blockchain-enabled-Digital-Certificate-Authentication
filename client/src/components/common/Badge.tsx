import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

const tones: Record<string, string> = {
  neutral:
    "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100",
  success:
    "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200",
  warning:
    "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  danger:
    "bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-200",
  info: "bg-brand-100 text-brand-900 dark:bg-brand-950/60 dark:text-mint-300",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof tones }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
