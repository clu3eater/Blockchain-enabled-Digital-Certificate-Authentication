const DEFAULT_GATEWAY =
  import.meta.env.VITE_IPFS_GATEWAY || "https://gateway.pinata.cloud/ipfs/";

export function ipfsToHttp(uri: string): string {
  if (!uri) return "";
  if (uri.startsWith("ipfs://")) {
    const path = uri.replace("ipfs://", "").replace(/^ipfs\//, "");
    const base = DEFAULT_GATEWAY.endsWith("/")
      ? DEFAULT_GATEWAY
      : `${DEFAULT_GATEWAY}/`;
    return `${base}${path}`;
  }
  return uri;
}

export type IpfsMetadata = {
  name?: string;
  description?: string;
  image?: string;
  attributes?: Array<{ trait_type?: string; value?: string | number }>;
};

export async function fetchJsonFromUri<T>(uri: string): Promise<T> {
  const url = ipfsToHttp(uri);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load metadata (${res.status})`);
  return res.json() as Promise<T>;
}
