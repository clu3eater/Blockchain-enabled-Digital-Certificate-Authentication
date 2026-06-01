import { useAccount, useReadContract } from "wagmi";
import { certificateAbi, getContractAddress } from "@/constants/contract";

export function useIsAdmin() {
  const { address, isConnected } = useAccount();
  const contractAddress = getContractAddress();

  const { data: owner, isLoading, isError } = useReadContract({
    address: contractAddress,
    abi: certificateAbi,
    functionName: "owner",
    query: {
      enabled: Boolean(contractAddress),
    },
  });

  const isAdmin =
    Boolean(isConnected && address && owner) &&
    address.toLowerCase() === String(owner).toLowerCase();

  return {
    isAdmin,
    isLoading,
    isError,
    isConnected,
    owner: owner as `0x${string}` | undefined,
    contractAddress,
    hasConfiguredContract: Boolean(contractAddress),
  };
}
