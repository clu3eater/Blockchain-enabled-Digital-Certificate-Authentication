import { useAccount, useChainId } from "wagmi";
import { EXPECTED_CHAIN_ID } from "@/constants/contract";
import { Badge } from "./Badge";

export function NetworkWarning() {
  const { isConnected } = useAccount();
  const chainId = useChainId();

  if (!isConnected) return null;
  if (chainId === EXPECTED_CHAIN_ID) return null;

  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center font-sans text-sm text-amber-950 dark:border-amber-800/40 dark:bg-amber-950/35 dark:text-amber-100">
      <Badge tone="warning" className="mr-2">
        Wrong network
      </Badge>
      Switch to Sepolia (chain {EXPECTED_CHAIN_ID}) in your wallet to use this app.
    </div>
  );
}
