// src/lib/api.ts
export const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ?? "";

type ApiOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
  auth?: boolean; // par défaut TRUE
};

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  if (!BASE_URL) throw new Error("API base URL manquante (NEXT_PUBLIC_API_BASE_URL).");

  const url = `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  // ✅ On envoie le token par défaut (sauf auth:false)
  if (options.auth !== false) {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(url, { ...options, headers });

  if (!res.ok) {
    const ctype = res.headers.get("content-type") || "";
    const body = ctype.includes("application/json") ? await res.json() : await res.text();
    const message =
      typeof body === "object" && body?.message
        ? body.message
        : typeof body === "string"
        ? body.slice(0, 300)
        : `HTTP ${res.status}`;
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  const ctype = res.headers.get("content-type") || "";
  if (!ctype.includes("application/json")) throw new Error("Réponse non JSON de l’API.");
  return (await res.json()) as T;
}
