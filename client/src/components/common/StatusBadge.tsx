import { Badge } from "./Badge";

export type CertStatus = "VALID" | "REVOKED" | "EXPIRED" | "INVALID" | string;

export function StatusBadge({ status }: { status: CertStatus }) {
  const s = String(status).toUpperCase();
  const tone =
    s === "VALID"
      ? "success"
      : s === "REVOKED" || s === "INVALID"
        ? "danger"
        : s === "EXPIRED"
          ? "warning"
          : "neutral";
  return <Badge tone={tone}>{s}</Badge>;
}
