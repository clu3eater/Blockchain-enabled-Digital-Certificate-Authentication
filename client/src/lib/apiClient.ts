const base = import.meta.env.VITE_API_URL || "http://localhost:5000";

function join(path: string) {
  const b = base.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${b}${p}`;
}

export type ApiError = { message: string; status?: number };

async function parseJson<T>(res: Response): Promise<T> {
  const text = await res.text();
  if (!text) return {} as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    return { message: text } as T;
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(join(path), { credentials: "omit" });
  const data = await parseJson<T & { message?: string }>(res);
  if (!res.ok) {
    const msg =
      (data as { message?: string }).message || `Request failed (${res.status})`;
    throw Object.assign(new Error(msg), { status: res.status });
  }
  return data as T;
}

export async function apiPost<TBody extends object, TRes>(
  path: string,
  body: TBody,
): Promise<TRes> {
  const res = await fetch(join(path), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await parseJson<TRes & { message?: string }>(res);
  if (!res.ok) {
    const msg =
      (data as { message?: string }).message || `Request failed (${res.status})`;
    throw Object.assign(new Error(msg), { status: res.status });
  }
  return data as TRes;
}

export async function apiPut<TBody extends object, TRes>(
  path: string,
  body: TBody,
): Promise<TRes> {
  const res = await fetch(join(path), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await parseJson<TRes & { message?: string }>(res);
  if (!res.ok) {
    const msg =
      (data as { message?: string }).message || `Request failed (${res.status})`;
    throw Object.assign(new Error(msg), { status: res.status });
  }
  return data as TRes;
}

/** Certificate record shape (Mongo + chain refs) — flexible for backend evolution. */
export type CertificateRecord = {
  tokenId: number;
  certID?: string;
  studentName?: string;
  rollNumber?: string;
  course?: string;
  college?: string;
  email?: string;
  studentWallet?: string;
  ipfsPdfCID?: string;
  ipfsMetadataCID?: string;
  pdfHash?: string;
  txHash?: string;
  issueDate?: string;
  expiryDate?: string;
  status?: "active" | "revoked" | "expired";
};

export async function searchCertificates(q: string) {
  const query = encodeURIComponent(q);
  return apiGet<{ certificates?: CertificateRecord[]; data?: CertificateRecord[] }>(
    `/api/search?q=${query}`,
  );
}

export async function fetchStudentCertificates(wallet: string) {
  const w = encodeURIComponent(wallet);
  return apiGet<{
    certificates?: CertificateRecord[];
    data?: CertificateRecord[];
  }>(`/api/student/${w}`);
}

export async function lookupPdfHash(hash: string) {
  const h = encodeURIComponent(hash);
  return apiGet<{ tokenId?: number; certificate?: CertificateRecord }>(
    `/api/verify/pdf?hash=${h}`,
  );
}

export type IssuePayload = {
  studentName: string;
  rollNumber: string;
  course: string;
  college: string;
  email: string;
  studentWallet: string;
  expiryDate: string;
};

export async function issueCertificate(payload: IssuePayload) {
  return apiPost<IssuePayload, { success?: boolean; tokenId?: number; txHash?: string }>(
    "/api/issue",
    payload,
  );
}

export async function revokeCertificateApi(tokenId: number) {
  return apiPut<{ tokenId: number }, { success?: boolean }>("/api/revoke", {
    tokenId,
  });
}
