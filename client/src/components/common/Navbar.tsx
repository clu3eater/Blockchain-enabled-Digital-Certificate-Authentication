import { Link, NavLink } from "react-router-dom";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Zap, AlertTriangle, Wallet } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/cn";
import { useAccount } from "wagmi";
import { GradmintLogo } from "./GradmintLogo";

const nav = [
  { to: "/verify", label: "Verify" },
  { to: "/student", label: "Student" },
  { to: "/admin", label: "Admin" },
];

export function Navbar() {
  const { address, isConnected } = useAccount();
  const adminWallet = import.meta.env.VITE_ADMIN_WALLET?.toLowerCase();
  const isAdmin = isConnected && address?.toLowerCase() === adminWallet;
  const filteredNav = nav.filter(item => item.label !== "Admin" || isAdmin);

  return (
    <div className="fixed left-0 right-0 top-4 z-50 flex justify-center px-4">
      <header className="w-full max-w-7xl rounded-2xl border border-white/20 bg-white/10 shadow-lg shadow-black/10 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 dark:shadow-black/40">
        <div className="flex items-center justify-between gap-6 px-6 py-3 sm:px-10">

          {/* Logo */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5 font-display font-bold text-slate-900 dark:text-white"
          >
            <GradmintLogo className="h-12 w-12 motion-reduce:transition-none" />
            <span className="hidden text-xl tracking-tight sm:inline">GRADMINT</span>
          </Link>

          {/* Nav links */}
          <nav className="flex flex-1 items-center justify-center gap-1" aria-label="Main">
            {filteredNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-surface-light hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white",
                    isActive && "bg-brand-50 text-brand-800 dark:bg-brand-950/50 dark:text-mint-400",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle />
            <ConnectButton.Custom>
              {({ account, chain, openAccountModal, openChainModal, openConnectModal, mounted }) => {
                const connected = mounted && account && chain;
                return (
                  <div
                    {...(!mounted && {
                      "aria-hidden": true,
                      style: { opacity: 0, pointerEvents: "none", userSelect: "none" },
                    })}
                  >
                    {!connected ? (
                      <button
                        onClick={openConnectModal}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition-all duration-200 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/40 active:scale-95"
                      >
                        Connect Wallet
                        <Zap size={14} className="fill-white" />
                      </button>
                    ) : chain.unsupported ? (
                      <button
                        onClick={openChainModal}
                        className="inline-flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-500/20 dark:text-red-400"
                      >
                        <AlertTriangle size={14} />
                        Wrong network
                      </button>
                    ) : (
                      <button
                        onClick={openAccountModal}
                        className="inline-flex items-center gap-2 rounded-xl border border-mint-400/30 bg-mint-400/10 px-4 py-2 text-sm font-semibold text-slate-800 transition-all duration-200 hover:border-mint-400/60 hover:bg-mint-400/20 dark:text-white"
                      >
                        <Wallet size={14} className="text-mint-500" />
                        {account.displayName}
                      </button>
                    )}
                  </div>
                );
              }}
            </ConnectButton.Custom>
          </div>
        </div>
      </header>
    </div>
  );
}
