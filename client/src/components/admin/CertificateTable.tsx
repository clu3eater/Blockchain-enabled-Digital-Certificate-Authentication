import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { searchCertificates, type CertificateRecord } from "@/lib/apiClient";
import { formatDate } from "@/lib/format";
import { RevokeButton } from "./RevokeButton";
import { Button } from "@/components/common/Button";
import { StatusBadge } from "@/components/common/StatusBadge";

function normalizeList(
  res: Awaited<ReturnType<typeof searchCertificates>>,
): CertificateRecord[] {
  const any = res as { certificates?: CertificateRecord[]; data?: CertificateRecord[] };
  return any.certificates ?? any.data ?? [];
}

export function CertificateTable() {
  const [q, setQ] = useState("");
  const [submitted, setSubmitted] = useState("");

  const query = useQuery({
    queryKey: ["search", submitted],
    queryFn: () => searchCertificates(submitted),
    enabled: submitted.length >= 2,
  });

  const rows = query.data ? normalizeList(query.data) : [];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="block flex-1">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Search by name or roll number
          </span>
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Rahul or CSE2021045"
          />
        </label>
        <Button
          type="button"
          variant="secondary"
          onClick={() => setSubmitted(q.trim())}
          disabled={q.trim().length < 2}
        >
          Search
        </Button>
      </div>

      {query.isFetching ? (
        <p className="text-sm text-slate-600 dark:text-slate-400">Searching…</p>
      ) : null}
      {query.isError ? (
        <p className="text-sm text-red-600 dark:text-red-400">
          {(query.error as Error).message}
        </p>
      ) : null}

      {submitted && !query.isFetching && rows.length === 0 ? (
        <p className="text-sm text-slate-600 dark:text-slate-400">No results.</p>
      ) : null}

      {rows.length > 0 ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-900/80">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">
                  Token
                </th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">
                  Student
                </th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">
                  Roll
                </th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">
                  Expiry
                </th>
                <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white">
                  Status
                </th>
                <th className="px-4 py-3 text-right font-semibold text-slate-900 dark:text-white">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
              {rows.map((r) => {
                const chainStatus =
                  r.status === "revoked"
                    ? "REVOKED"
                    : r.status === "expired"
                      ? "EXPIRED"
                      : "VALID";
                return (
                  <tr key={r.tokenId}>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-900 dark:text-white">
                      #{r.tokenId}
                    </td>
                    <td className="px-4 py-3 text-slate-900 dark:text-white">
                      {r.studentName ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                      {r.rollNumber ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                      {formatDate(r.expiryDate)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={chainStatus} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      {r.status === "revoked" ? (
                        <span className="text-xs text-slate-500">Revoked</span>
                      ) : (
                        <RevokeButton
                          tokenId={r.tokenId}
                          onDone={() => void query.refetch()}
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
