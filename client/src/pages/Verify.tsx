import { useSearchParams } from "react-router-dom";
import { Tabs } from "@/components/common/Tabs";
import { VerifyByID } from "@/components/verify/VerifyByID";
import { VerifyByPDF } from "@/components/verify/VerifyByPDF";
import { useState } from "react";
import { getContractAddress } from "@/constants/contract";

export function Verify() {
  const [mode, setMode] = useState<"id" | "pdf">("id");
  const [search] = useSearchParams();
  const tokenFromUrl = search.get("tokenId") ?? undefined;

  const contract = getContractAddress();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
        Verify certificate
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Check authenticity by token ID (on-chain) or by uploading the original PDF
        (hash lookup via backend).
      </p>
      {!contract ? (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
          Set <code className="font-mono">VITE_CONTRACT_ADDRESS</code> in{" "}
          <code className="font-mono">.env</code> to enable on-chain reads.
        </p>
      ) : null}
      <div className="mt-8">
        <Tabs
          tabs={[
            { id: "id", label: "By token ID" },
            { id: "pdf", label: "By PDF upload" },
          ]}
          active={mode}
          onChange={(id) => setMode(id as "id" | "pdf")}
        />
      </div>
      <div className="mt-8">
        {mode === "id" ? (
          <VerifyByID initialTokenId={tokenFromUrl} />
        ) : (
          <VerifyByPDF />
        )}
      </div>
    </div>
  );
}
