import { useState } from "react";
import { readContract } from "wagmi/actions";
import { wagmiConfig } from "@/constants/wagmiConfig";
import { certificateAbi, getContractAddress } from "@/constants/contract";
import { fetchJsonFromUri, type IpfsMetadata } from "@/lib/ipfs";
import { sha256HexFromFile } from "@/lib/hash";
import { lookupPdfHash } from "@/lib/apiClient";
import { Button } from "@/components/common/Button";
import { ResultCard } from "./ResultCard";
import type { CertStatus } from "@/components/common/StatusBadge";

export function VerifyByPDF() {
  const contract = getContractAddress();
  const [file, setFile] = useState<File | null>(null);
  const [hashPreview, setHashPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    tokenId: string;
    status: CertStatus;
    metadata: IpfsMetadata | null;
  } | null>(null);

  async function onPick(f: File | null) {
    setFile(f);
    setResult(null);
    setError(null);
    setHashPreview(null);
    if (!f) return;
    try {
      const h = await sha256HexFromFile(f);
      setHashPreview(h);
    } catch {
      setHashPreview(null);
    }
  }

  async function runVerify() {
    setError(null);
    setResult(null);
    if (!contract) {
      setError("Set VITE_CONTRACT_ADDRESS in your .env file.");
      return;
    }
    if (!file) {
      setError("Choose a PDF file.");
      return;
    }
    setLoading(true);
    try {
      const hash = await sha256HexFromFile(file);
      let tokenIdNum: number | undefined;
      try {
        const res = await lookupPdfHash(hash);
        tokenIdNum =
          res.tokenId ??
          (res.certificate as { tokenId?: number } | undefined)?.tokenId;
      } catch (e) {
        const err = e as Error & { status?: number };
        if (err.status === 404) {
          setError(
            "No certificate found for this PDF hash. Is the backend running and seeded?",
          );
          setLoading(false);
          return;
        }
        throw e;
      }

      if (tokenIdNum === undefined || Number.isNaN(Number(tokenIdNum))) {
        setError("Backend did not return a tokenId for this hash.");
        setLoading(false);
        return;
      }

      const tokenId = BigInt(tokenIdNum);
      const status = (await readContract(wagmiConfig, {
        address: contract,
        abi: certificateAbi,
        functionName: "verifyCertificate",
        args: [tokenId],
      })) as string;

      let metadata: IpfsMetadata | null = null;
      if (status !== "INVALID") {
        try {
          const uri = (await readContract(wagmiConfig, {
            address: contract,
            abi: certificateAbi,
            functionName: "tokenURI",
            args: [tokenId],
          })) as string;
          metadata = await fetchJsonFromUri<IpfsMetadata>(uri);
        } catch {
          metadata = null;
        }
      }

      setResult({
        tokenId: String(tokenIdNum),
        status: status as CertStatus,
        metadata,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Verification failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Upload original PDF
        </label>
        <input
          type="file"
          accept="application/pdf"
          className="mt-2 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:font-sans file:text-sm file:font-semibold file:text-brand-800 hover:file:bg-brand-100 dark:text-slate-300 dark:file:bg-brand-950/50 dark:file:text-mint-300"
          onChange={(e) => void onPick(e.target.files?.[0] ?? null)}
        />
        {hashPreview ? (
          <p className="mt-2 break-all font-mono text-xs text-slate-500 dark:text-slate-400">
            SHA-256: {hashPreview}
          </p>
        ) : null}
      </div>

      <Button
        type="button"
        onClick={() => void runVerify()}
        disabled={loading || !file}
      >
        {loading ? "Verifying…" : "Verify PDF"}
      </Button>

      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : null}

      {result ? (
        <ResultCard
          tokenId={result.tokenId}
          status={result.status}
          metadata={result.metadata}
          onReset={() => {
            setResult(null);
            setError(null);
            setFile(null);
            setHashPreview(null);
          }}
        />
      ) : null}
    </div>
  );
}
