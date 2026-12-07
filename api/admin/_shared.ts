import { createClient } from "@supabase/supabase-js";
import { createHmac, timingSafeEqual } from "crypto";

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12h

export const ALLOWED_TABLES = [
  "kidami_products",
  "kidami_product_images",
  "kidami_articles",
  "kidami_reviews",
  "kidami_translations",
  "kidami_seo_settings",
  "kidami_gift_picks",
] as const;
export type AllowedTable = (typeof ALLOWED_TABLES)[number];

export type AdminRequest = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  query?: Record<string, string | string[] | undefined>;
};
export type AdminResponse = {
  status: (code: number) => AdminResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};
type MinimalRequest = AdminRequest;
type MinimalResponse = {
  status: (code: number) => MinimalResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured");
  return secret;
}

export function getServiceClient() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not configured");
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

export function signSession(): string {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_TTL_MS })).toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySession(token: string | undefined | null): boolean {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

export function getBearerToken(req: MinimalRequest): string | undefined {
  const header = req.headers.authorization;
  const value = Array.isArray(header) ? header[0] : header;
  if (!value || !value.startsWith("Bearer ")) return undefined;
  return value.slice("Bearer ".length).trim();
}

export function requireAuth(req: MinimalRequest, res: MinimalResponse): boolean {
  if (!verifySession(getBearerToken(req))) {
    res.status(401).json({ error: "未登录或登录已过期，请重新登录后台。" });
    return false;
  }
  return true;
}

export function readJsonBody<T = Record<string, unknown>>(req: MinimalRequest): T {
  const body = req.body;
  if (!body) return {} as T;
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as T;
    } catch {
      return {} as T;
    }
  }
  return body as T;
}

export function methodNotAllowed(res: MinimalResponse, allowed: string[]) {
  res.setHeader("Allow", allowed.join(", "));
  res.status(405).json({ error: "Method not allowed" });
}
