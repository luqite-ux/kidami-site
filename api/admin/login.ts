import { createHash } from "crypto";
import { type AdminRequest, type AdminResponse, getServiceClient, methodNotAllowed, readJsonBody, signSession } from "./_shared.js";

function sha256Hex(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

async function getStoredHash(): Promise<string | null> {
  const db = getServiceClient();
  const { data } = await db
    .from("kidami_admin_auth")
    .select("value")
    .eq("key", "admin_password_hash")
    .maybeSingle();
  return data?.value ?? null;
}

export default async function handler(req: AdminRequest, res: AdminResponse) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);

  const { password } = readJsonBody<{ password?: string }>(req);
  if (!password || typeof password !== "string") {
    return res.status(400).json({ error: "请输入密码" });
  }

  const storedHash = await getStoredHash();
  const ok = storedHash
    ? sha256Hex(password) === storedHash
    : password === process.env.ADMIN_PASSWORD;

  if (!ok) return res.status(401).json({ error: "密码错误，请重试" });

  res.status(200).json({ token: signSession() });
}
