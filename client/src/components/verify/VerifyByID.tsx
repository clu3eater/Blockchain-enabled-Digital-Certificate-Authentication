import { useEffect, useState } from "react";
import { readContract } from "wagmi/actions";
import { wagmiConfig } from "@/constants/wagmiConfig";
import { certificateAbi, getContractAddress } from "@/constants/contract";
import { fetchJsonFromUri, type IpfsMetadata } from "@/lib/ipfs";
import { Button } from "@/components/common/Button";
import { ResultCard } from "./ResultCard";
import type { CertStatus } from "@/components/common/StatusBadge";

export function VerifyByID({ initialTokenId }: { initialTokenId?: string }) {
  const contract = getContractAddress();
  const [input, setInput] = useState(initialTokenId ?? "");

  useEffect(() => {
    if (initialTokenId !== undefined) setInput(initialTokenId);
  }, [initialTokenId]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    tokenId: string;
    status: CertStatus;
    metadata: IpfsMetadata | null;
  } | null>(null);

  async function runVerify() {
    setError(null);
    setResult(null);
    if (!contract) {
      setError("Set VITE_CONTRACT_ADDRESS in your .env file.");
      return;
    }
    const trimmed = input.trim();
    if (!/^\d+$/.test(trimmed)) {
      setError("Enter a numeric token ID.");
      return;
    }
    const tokenId = BigInt(trimmed);
    setLoading(true);
    try {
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
        tokenId: trimmed,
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="block flex-1">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Token ID
          </span>
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-sans text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:border-mint-500 dark:focus:ring-mint-500/25"
            placeholder="e.g. 1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            inputMode="numeric"
          />
        </label>
        <Button
          type="button"
          onClick={() => void runVerify()}
          disabled={loading}
          className="shrink-0 sm:min-w-[140px]"
        >
          {loading ? "Checking…" : "Verify"}
        </Button>
      </div>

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
          }}
        />
      ) : null}
    </div>
  );
}
