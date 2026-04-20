import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { IssueForm } from "@/components/admin/IssueForm";
import { CertificateTable } from "@/components/admin/CertificateTable";
import { Card } from "@/components/common/Card";

export function Admin() {
  const {
    isAdmin,
    isLoading,
    isConnected,
    hasConfiguredContract,
    contractAddress,
  } = useIsAdmin();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Admin panel
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Connect the contract owner wallet to issue and revoke certificates.
          </p>
        </div>
        <ConnectButton />
      </div>

      {!hasConfiguredContract ? (
        <Card className="mt-8 border-amber-200 bg-amber-50/80 dark:border-amber-900/50 dark:bg-amber-950/30">
          <p className="text-sm text-amber-950 dark:text-amber-100">
            Set <code className="font-mono">VITE_CONTRACT_ADDRESS</code> in{" "}
            <code className="font-mono">.env</code> to the deployed contract on Sepolia.
          </p>
        </Card>
      ) : (
        <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
          Contract: {contractAddress}
        </p>
      )}

      {!isConnected ? (
        <p className="mt-10 text-center text-slate-600 dark:text-slate-400">
          Connect your admin wallet to continue.
        </p>
      ) : null}

      {isConnected && isLoading ? (
        <p className="mt-10 text-slate-600 dark:text-slate-400">Checking…</p>
      ) : null}

      {isConnected && !isLoading && !isAdmin ? (
        <Card className="mt-10 border-red-200 bg-red-50/80 dark:border-red-900/50 dark:bg-red-950/30">
          <p className="font-medium text-red-900 dark:text-red-200">
            Access denied
          </p>
          <p className="mt-2 text-sm text-red-800 dark:text-red-300">
            Only the contract <code className="font-mono">owner</code> wallet can use
            admin tools.
          </p>
        </Card>
      ) : null}

      {isConnected && !isLoading && isAdmin ? (
        <div className="mt-10 space-y-12">
          <IssueForm />
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Search & revoke
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Uses <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">GET /api/search</code>{" "}
              and on-chain <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">revokeCertificate</code>.
            </p>
            <div className="mt-6">
              <CertificateTable />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
