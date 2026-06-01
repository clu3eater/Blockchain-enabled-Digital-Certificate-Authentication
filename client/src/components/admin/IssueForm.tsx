import { useState } from "react";
import { issueCertificate, type IssuePayload } from "@/lib/apiClient";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";

const empty: IssuePayload = {
  studentName: "",
  rollNumber: "",
  course: "",
  college: "",
  email: "",
  studentWallet: "",
  expiryDate: "",
};

export function IssueForm() {
  const [form, setForm] = useState<IssuePayload>(empty);
  const [phase, setPhase] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [result, setResult] = useState<{
    tokenId?: number;
    txHash?: string;
  } | null>(null);

  function update<K extends keyof IssuePayload>(key: K, value: IssuePayload[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  // Tomorrow's date as the minimum selectable expiry
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Validate expiry date is in the future
    const expiry = new Date(form.expiryDate);
    if (expiry <= today) {
      setPhase("error");
      setMessage("Expiry date must be in the future. Please choose a valid date.");
      return;
    }

    setPhase("submitting");
    setMessage(null);
    setResult(null);
    try {
      const res = await issueCertificate(form);
      setPhase("success");
      setResult({ tokenId: res.tokenId, txHash: res.txHash });
      setMessage("Certificate issued (backend pipeline).");
      setForm(empty);
    } catch (err) {
      setPhase("error");
      setMessage(err instanceof Error ? err.message : "Issue failed.");
    }
  }

  return (
    <Card>
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        Issue certificate
      </h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Submits to <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">POST /api/issue</code>. Ensure your Express backend implements this route.
      </p>
      <form onSubmit={(e) => void onSubmit(e)} className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Student name
          </span>
          <input
            required
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={form.studentName}
            onChange={(e) => update("studentName", e.target.value)}
          />
        </label>
        <label>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Roll number
          </span>
          <input
            required
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={form.rollNumber}
            onChange={(e) => update("rollNumber", e.target.value)}
          />
        </label>
        <label>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Course
          </span>
          <input
            required
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={form.course}
            onChange={(e) => update("course", e.target.value)}
          />
        </label>
        <label className="sm:col-span-2">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            College
          </span>
          <input
            required
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={form.college}
            onChange={(e) => update("college", e.target.value)}
          />
        </label>
        <label>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
          </span>
          <input
            required
            type="email"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </label>
        <label>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Student wallet
          </span>
          <input
            required
            placeholder="0x…"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={form.studentWallet}
            onChange={(e) => update("studentWallet", e.target.value)}
          />
        </label>
        <label className="sm:col-span-2">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Expiry date
          </span>
          <input
            required
            type="date"
            min={minDate}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={form.expiryDate}
            onChange={(e) => update("expiryDate", e.target.value)}
          />
        </label>
        <div className="sm:col-span-2">
          <Button type="submit" disabled={phase === "submitting"}>
            {phase === "submitting" ? "Issuing…" : "Issue certificate"}
          </Button>
        </div>
      </form>
      {message ? (
        <p
          className={`mt-4 text-sm ${
            phase === "error"
              ? "text-red-600 dark:text-red-400"
              : "text-emerald-700 dark:text-emerald-400"
          }`}
          role="status"
        >
          {message}
        </p>
      ) : null}
      {result?.tokenId !== undefined ? (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Token ID: <strong>{result.tokenId}</strong>
          {result.txHash ? (
            <>
              {" "}
              ·{" "}
              <a
                className="text-brand-700 underline dark:text-brand-400"
                href={`https://sepolia.etherscan.io/tx/${result.txHash}`}
                target="_blank"
                rel="noreferrer"
              >
                View tx
              </a>
            </>
          ) : null}
        </p>
      ) : null}
    </Card>
  );
}
