import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ipfsToHttp } from "@/lib/ipfs";
import type { CertificateRecord } from "@/lib/apiClient";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

const linkBtn =
  "inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-sans text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-surface-light dark:border-mint-500/25 dark:bg-surface-carbon dark:text-mint-200 dark:hover:border-mint-400/40";

function pdfUrl(c: CertificateRecord) {
  const cid = c.ipfsPdfCID;
  if (!cid) return "";
  if (cid.startsWith("ipfs://") || cid.startsWith("http")) return ipfsToHttp(cid);
  return ipfsToHttp(`ipfs://${cid}`);
}

export function NFTCard({ cert }: { cert: CertificateRecord }) {
  const verifyUrl = `${window.location.origin}/verify?tokenId=${cert.tokenId}`;
  const href = pdfUrl(cert);

  const chainStatus =
    cert.status === "revoked"
      ? "REVOKED"
      : cert.status === "expired"
        ? "EXPIRED"
        : "VALID";

  return (
    <Card className="flex flex-col gap-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-semibold text-slate-900 dark:text-white">
            #{cert.tokenId}
          </span>
          {cert.certID ? (
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {cert.certID}
            </span>
          ) : null}
          <StatusBadge status={chainStatus} />
        </div>
        <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">
          {cert.studentName ?? "Certificate"}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {[cert.course, cert.college].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Expires {formatDate(cert.expiryDate)}
        </p>
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" className={cn(linkBtn)}>
            Open PDF
          </a>
        ) : null}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => void navigator.clipboard.writeText(verifyUrl)}
        >
          Copy verify link
        </Button>
      </div>
    </Card>
  );
}
