import type { CertificateRecord } from "@/lib/apiClient";
import { NFTCard } from "./NFTCard";

export function NFTGrid({ items }: { items: CertificateRecord[] }) {
  if (!items.length) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 px-6 py-12 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
        No certificates found for this wallet. Ask your institution to mint to your
        address, or check back after issuance.
      </p>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((c) => (
        <NFTCard key={c.tokenId} cert={c} />
      ))}
    </div>
  );
}
