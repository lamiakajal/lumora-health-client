import { notFound, redirect } from "next/navigation";
import { ApiError, apiRequest } from "@/lib/api/server";
import { hasRole, normalizeRole, type Role } from "@/lib/auth/roles";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role?: string | null;
};

export type AppSession = {
  session: { id: string; expiresAt: string };
  user: SessionUser;
} | null;

/** The signed-in session, or null. Reads cookies, so call it inside <Suspense>. */
export async function getSession(): Promise<AppSession> {
  const res = await apiRequest("/api/auth/get-session");
  if (res.status === 401) return null;
  if (!res.ok) throw new ApiError(res.status, "Could not check the session.");
  return ((await res.json()) as AppSession) ?? null;
}

/** Sends visitors who are not signed in to the login page, then back where they were. */
export async function requireUser(nextPath: string) {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  const role = normalizeRole(session.user.role);
  return { session, user: session.user, role };
}

/** Like requireUser, but shows a 404 to signed-in people without the right role. */
export async function requireRole(allowed: readonly Role[], nextPath: string) {
  const result = await requireUser(nextPath);
  if (!hasRole(result.role, allowed)) notFound();
  return result;
}
