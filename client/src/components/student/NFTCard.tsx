import { useState } from "react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { CertificateRecord } from "@/lib/apiClient";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || "";

const linkBtn =
  "inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-sans text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-surface-light dark:border-mint-500/25 dark:bg-surface-carbon dark:text-mint-200 dark:hover:border-mint-400/40";

/** Copies text to clipboard with fallback */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
}

export function NFTCard({ cert }: { cert: CertificateRecord }) {
  const [copied, setCopied] = useState<"verify" | "contract" | null>(null);
  const [showMetamask, setShowMetamask] = useState(false);

  const verifyUrl = `${window.location.origin}/verify?tokenId=${cert.tokenId}`;

  // Use backend proxy to serve PDF (avoids Pinata gateway restriction)
  const pdfHref = cert.ipfsPdfCID
    ? `${API_URL}/api/pdf/${cert.tokenId}`
    : "";

  const chainStatus =
    cert.status === "revoked"
      ? "REVOKED"
      : cert.status === "expired"
        ? "EXPIRED"
        : "VALID";

  const handleCopy = async (text: string, type: "verify" | "contract") => {
    await copyText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const truncatedAddress = CONTRACT_ADDRESS
    ? `${CONTRACT_ADDRESS.slice(0, 6)}...${CONTRACT_ADDRESS.slice(-4)}`
    : "";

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

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2">
        {pdfHref ? (
          <a
            href={pdfHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkBtn)}
          >
            📄 Open PDF
          </a>
        ) : (
          <span className="text-xs text-slate-400 italic">No PDF available</span>
        )}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => handleCopy(verifyUrl, "verify")}
        >
          {copied === "verify" ? "✅ Copied!" : "📋 Copy verify link"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowMetamask(!showMetamask)}
        >
          🦊 {showMetamask ? "Hide" : "Add to MetaMask"}
        </Button>
      </div>

      {/* MetaMask import helper */}
      {showMetamask && (
        <div className="rounded-xl border border-amber-300/40 bg-amber-50/80 p-3 text-left dark:border-amber-500/20 dark:bg-amber-950/30">
          <p className="mb-2 text-xs font-bold text-amber-800 dark:text-amber-300">
            How to import this NFT in MetaMask:
          </p>
          <ol className="mb-3 list-inside list-decimal space-y-1 text-xs text-amber-700 dark:text-amber-400">
            <li>Open MetaMask → switch to <strong>Sepolia</strong> network</li>
            <li>Go to the <strong>NFTs</strong> tab</li>
            <li>Click <strong>"Import NFT"</strong></li>
            <li>Paste the contract address and token ID below</li>
          </ol>

          <div className="space-y-2">
            {/* Contract Address */}
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-xs font-medium text-slate-600 dark:text-slate-400">
                Contract:
              </span>
              <code className="min-w-0 flex-1 truncate rounded bg-white px-2 py-1 text-xs text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                {truncatedAddress}
              </code>
              <button
                onClick={() => handleCopy(CONTRACT_ADDRESS, "contract")}
                className="shrink-0 rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-brand-700 active:scale-95"
              >
                {copied === "contract" ? "✅" : "Copy"}
              </button>
            </div>

            {/* Token ID */}
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-xs font-medium text-slate-600 dark:text-slate-400">
                Token ID:
              </span>
              <code className="rounded bg-white px-2 py-1 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                {cert.tokenId}
              </code>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
