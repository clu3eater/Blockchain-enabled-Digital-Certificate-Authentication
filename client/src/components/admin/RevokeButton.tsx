import { useEffect, useRef, useState } from "react";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { certificateAbi, getContractAddress } from "@/constants/contract";
import { revokeCertificateApi } from "@/lib/apiClient";
import { Button } from "@/components/common/Button";

export function RevokeButton({
  tokenId,
  onDone,
}: {
  tokenId: number;
  onDone?: () => void;
}) {
  const contract = getContractAddress();
  const [localError, setLocalError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();
  const syncedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const { writeContractAsync, isPending: isSigning, error: writeError } =
    useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  useEffect(() => {
    syncedRef.current = false;
  }, [tokenId]);

  useEffect(() => {
    if (!isSuccess || !txHash || syncedRef.current) return;
    syncedRef.current = true;
    let cancelled = false;
    void (async () => {
      try {
        await revokeCertificateApi(tokenId);
        if (!cancelled) onDone?.();
      } catch (e) {
        syncedRef.current = false;
        setLocalError(
          e instanceof Error
            ? `${e.message} (On-chain revoke succeeded; sync MongoDB if needed.)`
            : "Failed to sync database.",
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isSuccess, txHash, tokenId]);

  async function revoke() {
    if (!contract) {
      setLocalError("Set VITE_CONTRACT_ADDRESS.");
      return;
    }
    if (
      !window.confirm(
        `Permanently revoke token #${tokenId}? This cannot be undone on-chain.`,
      )
    ) {
      return;
    }
    setLocalError(null);
    setTxHash(undefined);
    syncedRef.current = false;
    try {
      const hash = await writeContractAsync({
        address: contract,
        abi: certificateAbi,
        functionName: "revokeCertificate",
        args: [BigInt(tokenId)],
      });
      setTxHash(hash);
    } catch (e) {
      setLocalError(e instanceof Error ? e.message : "Transaction failed.");
    }
  }

  const busy = isSigning || isConfirming;

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        type="button"
        variant="danger"
        size="sm"
        onClick={() => void revoke()}
        disabled={busy}
      >
        {busy
          ? isConfirming
            ? "Confirming…"
            : "Sign in wallet…"
          : "Revoke"}
      </Button>
      {writeError ? (
        <span className="max-w-[14rem] text-right text-xs text-red-600 dark:text-red-400">
          {writeError.message}
        </span>
      ) : null}
      {localError ? (
        <span className="max-w-[14rem] text-right text-xs text-red-600 dark:text-red-400">
          {localError}
        </span>
      ) : null}
    </div>
  );
}
