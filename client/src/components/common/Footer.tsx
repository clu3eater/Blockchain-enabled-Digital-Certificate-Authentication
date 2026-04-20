import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-surface-light/90 py-10 dark:border-mint-500/15 dark:bg-surface-carbon/95">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-brand-600 dark:text-mint-400">
            GRADMINT
          </p>
          <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Decentralized certificate NFTs on Ethereum Sepolia. PDFs and metadata on IPFS.
            Demo — no warranty.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link
            to="/verify"
            className="text-brand-600 hover:underline dark:text-mint-400"
          >
            Verify
          </Link>
          <a
            href="https://sepolia.etherscan.io"
            target="_blank"
            rel="noreferrer"
            className="text-slate-600 hover:underline dark:text-slate-400"
          >
            Etherscan (Sepolia)
          </a>
        </div>
      </div>
    </footer>
  );
}
