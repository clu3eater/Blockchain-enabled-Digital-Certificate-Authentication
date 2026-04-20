import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

const btnPrimary =
  "inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-2.5 font-display text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface-carbon";

export function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">404</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Page not found.</p>
      <Link to="/" className={cn(btnPrimary, "mt-8 inline-block")}>
        Back home
      </Link>
    </div>
  );
}
