import { StatusBadge, type CertStatus } from "@/components/common/StatusBadge";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { ipfsToHttp, type IpfsMetadata } from "@/lib/ipfs";
import { cn } from "@/lib/cn";
import { useCallback } from "react";

const linkBtn =
  "inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-sans text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-surface-light dark:border-mint-500/25 dark:bg-surface-carbon dark:text-mint-200 dark:hover:border-mint-400/40";

export function ResultCard({
  tokenId,
  status,
  metadata,
  txHash,
  onReset,
}: {
  tokenId: string;
  status: CertStatus;
  metadata: IpfsMetadata | null;
  txHash?: string;
  onReset?: () => void;
}) {
  const copyVerifyLink = useCallback(() => {
    const url = `${window.location.origin}/verify?tokenId=${encodeURIComponent(tokenId)}`;
    void navigator.clipboard.writeText(url);
  }, [tokenId]);

  const pdfHref = metadata?.image ? ipfsToHttp(metadata.image) : "";

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Result
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-lg font-semibold text-slate-900 dark:text-white">
              Token #{tokenId}
            </span>
            <StatusBadge status={status} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {pdfHref ? (
            <a
              href={pdfHref}
              target="_blank"
              rel="noreferrer"
              className={cn(linkBtn)}
            >
              Open PDF
            </a>
          ) : null}
          <Button variant="secondary" size="sm" onClick={copyVerifyLink}>
            Copy verify link
          </Button>
          {onReset ? (
            <Button variant="ghost" size="sm" onClick={onReset}>
              Clear
            </Button>
          ) : null}
        </div>
      </div>

      {metadata?.name ? (
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-white">
            {metadata.name}
          </p>
          {metadata.description ? (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {metadata.description}
            </p>
          ) : null}
        </div>
      ) : null}

      {metadata?.attributes?.length ? (
        <dl className="grid gap-2 sm:grid-cols-2">
          {metadata.attributes.map((a, i) => (
            <div
              key={`${a.trait_type}-${i}`}
              className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                {a.trait_type}
              </dt>
              <dd className="text-sm font-medium text-slate-900 dark:text-white">
                {String(a.value)}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {txHash ? (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Mint tx:{" "}
          <a
            className="text-brand-600 underline dark:text-mint-400"
            href={`https://sepolia.etherscan.io/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
          >
            {txHash.slice(0, 10)}…
          </a>
        </p>
      ) : null}
    </Card>
  );
}
