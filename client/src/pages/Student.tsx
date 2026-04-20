import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useQuery } from "@tanstack/react-query";
import { fetchStudentCertificates, type CertificateRecord } from "@/lib/apiClient";
import { NFTGrid } from "@/components/student/NFTGrid";
import { Skeleton } from "@/components/common/Skeleton";

function normalizeList(res: {
  certificates?: CertificateRecord[];
  data?: CertificateRecord[];
}): CertificateRecord[] {
  return res.certificates ?? res.data ?? [];
}

export function Student() {
  const { address, isConnected } = useAccount();

  const q = useQuery({
    queryKey: ["student", address],
    queryFn: () => fetchStudentCertificates(address!),
    enabled: Boolean(address && isConnected),
  });

  const items = q.data ? normalizeList(q.data) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Student portal
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Connect the wallet that received your certificate NFTs.
          </p>
        </div>
        <ConnectButton />
      </div>

      {!isConnected ? (
        <p className="mt-10 text-center text-slate-600 dark:text-slate-400">
          Connect your wallet to load certificates from{" "}
          <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">
            GET /api/student/:wallet
          </code>
          .
        </p>
      ) : null}

      {isConnected && q.isLoading ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      ) : null}

      {isConnected && q.isError ? (
        <p className="mt-10 text-sm text-red-600 dark:text-red-400">
          {(q.error as Error).message}
        </p>
      ) : null}

      {isConnected && !q.isLoading && !q.isError ? (
        <div className="mt-10">
          <NFTGrid items={items} />
        </div>
      ) : null}
    </div>
  );
}
