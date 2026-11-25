import { headers } from "next/headers";

const API_URL = (process.env.API_URL ?? "http://localhost:4000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Calls the API server from a server component, passing the visitor's cookies along so
 * the server knows who is asking. Responses are never cached: they are personal.
 */
export async function apiRequest(path: string): Promise<Response> {
  const incoming = await headers();
  const forwarded: Record<string, string> = {
    accept: "application/json",
    cookie: incoming.get("cookie") ?? "",
  };
  // Let the API see the visitor's address rather than this server's, for logs and limits.
  const clientIp = incoming.get("x-forwarded-for");
  if (clientIp) forwarded["x-forwarded-for"] = clientIp;

  return fetch(`${API_URL}${path}`, { headers: forwarded, cache: "no-store" });
}

async function errorMessage(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as { error?: unknown };
    if (typeof body.error === "string") return body.error;
  } catch {
    // The body was not JSON; fall through to the generic message.
  }
  return `Request failed with status ${res.status}`;
}

/** GET a JSON resource. Throws an ApiError for any non-2xx answer. */
export async function apiGet<T>(path: string): Promise<T> {
  const res = await apiRequest(path);
  if (!res.ok) throw new ApiError(res.status, await errorMessage(res));
  return (await res.json()) as T;
}
