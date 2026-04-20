import type { Address } from "viem";

/** Minimal ABI aligned with `CertificateNFT.sol` (OpenZeppelin ERC721 + custom functions). */
export const certificateAbi = [
  {
    type: "function",
    name: "verifyCertificate",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "", type: "string" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "tokenURI",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "", type: "string" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "ownerOf",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "", type: "address" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "owner",
    inputs: [],
    outputs: [{ name: "", type: "address" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "revokeCertificate",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "issueCertificate",
    inputs: [
      { name: "studentWallet", type: "address" },
      { name: "name", type: "string" },
      { name: "roll", type: "string" },
      { name: "course", type: "string" },
      { name: "expiry", type: "uint256" },
      { name: "metadataURI", type: "string" },
    ],
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "nonpayable",
  },
] as const;

export function getContractAddress(): Address | undefined {
  const raw = import.meta.env.VITE_CONTRACT_ADDRESS;
  if (!raw || raw === "0x0000000000000000000000000000000000000000") {
    return undefined;
  }
  return raw as Address;
}

export const EXPECTED_CHAIN_ID = Number(
  import.meta.env.VITE_CHAIN_ID || "11155111",
);
