import { cn } from "@/lib/cn";

type Tab = { id: string; label: string };

export function Tabs({
  tabs,
  active,
  onChange,
  className,
}: {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex rounded-xl border border-slate-200 bg-surface-light p-1 dark:border-mint-500/20 dark:bg-slate-900/80",
        className,
      )}
      role="tablist"
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={active === t.id}
          className={cn(
            "rounded-lg px-4 py-2 text-sm font-medium transition",
            active === t.id
              ? "bg-white text-slate-900 shadow-sm dark:bg-surface-carbon dark:text-mint-300"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
          )}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
