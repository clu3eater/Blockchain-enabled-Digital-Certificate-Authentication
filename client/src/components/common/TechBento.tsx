import { cn } from "@/lib/cn";

type TechItem = {
  name: string;
  category: string;
  description: string;
  icon: string;
  accent: string;
  span?: string;
};

const stack: TechItem[] = [
  {
    name: "Ethereum",
    category: "Blockchain",
    description: "ERC-721 NFTs minted on Sepolia testnet for tamper-proof certificate ownership.",
    icon: "⟠",
    accent: "from-[#627EEA]/20 to-[#627EEA]/5 border-[#627EEA]/30",
    span: "md:col-span-2",
  },
  {
    name: "Solidity",
    category: "Smart Contract",
    description: "On-chain logic for minting, revoking, and verifying certificate NFTs.",
    icon: "◈",
    accent: "from-[#363636]/20 to-[#363636]/5 border-slate-500/30",
  },
  {
    name: "IPFS & Pinata",
    category: "Decentralized Storage",
    description: "Certificate PDFs and ERC-721 metadata pinned to IPFS via Pinata — content-addressed and censorship-resistant.",
    icon: "⬡",
    accent: "from-[#53E6D4]/20 to-[#53E6D4]/5 border-mint-400/30",
    span: "md:col-span-2",
  },
  {
    name: "React + Vite",
    category: "Frontend",
    description: "Fast SPA with Vite bundling and React 18 for the student, admin, and verify portals.",
    icon: "⚛",
    accent: "from-[#61DAFB]/20 to-[#61DAFB]/5 border-[#61DAFB]/30",
  },
  {
    name: "TypeScript",
    category: "Language",
    description: "End-to-end type safety across the frontend codebase.",
    icon: "TS",
    accent: "from-[#3178C6]/20 to-[#3178C6]/5 border-[#3178C6]/30",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description: "Utility-first styling with a custom design system — brand purples, neon mint accents, and dark mode.",
    icon: "✦",
    accent: "from-[#38BDF8]/20 to-[#38BDF8]/5 border-[#38BDF8]/30",
  },
  {
    name: "Wagmi + Viem",
    category: "Web3 Hooks",
    description: "React hooks for wallet connection, contract reads/writes, and chain state.",
    icon: "⚡",
    accent: "from-[#6045F4]/20 to-[#6045F4]/5 border-brand-500/30",
    span: "md:col-span-2",
  },
  {
    name: "RainbowKit",
    category: "Wallet UI",
    description: "Polished connect-wallet modal supporting MetaMask, WalletConnect, and more.",
    icon: "🌈",
    accent: "from-purple-500/20 to-pink-500/5 border-purple-400/30",
  },
  {
    name: "Node.js + Express",
    category: "Backend",
    description: "REST API handling certificate issuance, IPFS uploads, and MongoDB interactions.",
    icon: "⬡",
    accent: "from-[#68A063]/20 to-[#68A063]/5 border-[#68A063]/30",
  },
  {
    name: "MongoDB",
    category: "Database",
    description: "Off-chain storage for certificate metadata, student records, and admin logs.",
    icon: "🍃",
    accent: "from-[#47A248]/20 to-[#47A248]/5 border-[#47A248]/30",
  },
  {
    name: "Ethers.js",
    category: "Contract Interaction",
    description: "Low-level contract calls and event listening on the backend service.",
    icon: "◎",
    accent: "from-slate-400/20 to-slate-400/5 border-slate-400/30",
    span: "md:col-span-2",
  },
];

export function TechBento() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-mint-400">
        Built with
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        The tech stack
      </h2>
      <p className="mt-3 max-w-xl text-slate-500 dark:text-slate-400">
        A full-stack Web3 system — from smart contracts on Ethereum to a React frontend and a Node.js backend.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
        {stack.map((item) => (
          <div
            key={item.name}
            className={cn(
              "group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-black/30",
              item.accent,
              item.span,
            )}
          >
            {/* background glow blob */}
            <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-60" />

            <div className="flex items-start justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-lg font-bold backdrop-blur-sm dark:bg-white/10">
                {item.icon}
              </span>
              <span className="rounded-full bg-white/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600 backdrop-blur-sm dark:bg-white/10 dark:text-slate-300">
                {item.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
              {item.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
