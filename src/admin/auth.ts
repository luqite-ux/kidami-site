const TOKEN_KEY = "kidami_admin_token";

export function getAdminToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function tokenExpired(token: string): boolean {
  try {
    const [payload] = token.split(".");
    const { exp } = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    return typeof exp !== "number" || exp <= Date.now();
  } catch {
    return true;
  }
}

export function isAdminSession(): boolean {
  const token = getAdminToken();
  return !!token && !tokenExpired(token);
}

export function setAdminSession(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function adminLogin(password: string): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) return { ok: false, error: body.error || "登录失败" };
  setAdminSession(body.token);
  return { ok: true };
}

export function adminLogout() {
  setAdminSession(null);
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  const res = await adminFetch("/api/admin/change-password", { currentPassword, newPassword });
  if (!res.ok) return { ok: false, error: (res.body as { error?: string })?.error || "修改失败" };
  return { ok: true };
}

/** POST helper that attaches the admin bearer token; logs out on 401. */
export async function adminFetch(
  path: string,
  body?: unknown,
  method: "POST" | "GET" = "POST"
): Promise<{ ok: boolean; status: number; body: unknown }> {
  const token = getAdminToken();
  const res = await fetch(path, {
    method,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401) adminLogout();
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, body: json };
}
