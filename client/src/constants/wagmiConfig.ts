import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { sepolia } from "wagmi/chains";

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

if (!projectId || projectId === "your_walletconnect_cloud_project_id") {
  console.warn(
    "[GRADMINT] Set VITE_WALLETCONNECT_PROJECT_ID in .env (WalletConnect Cloud).",
  );
}

export const wagmiConfig = getDefaultConfig({
  appName: "GRADMINT",
  projectId: projectId || "00000000000000000000000000000000",
  chains: [sepolia],
  ssr: false,
});
