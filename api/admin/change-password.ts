import { createHash } from "crypto";
import { type AdminRequest, type AdminResponse, getServiceClient, methodNotAllowed, readJsonBody, requireAuth } from "./_shared.js";

function sha256Hex(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

export default async function handler(req: AdminRequest, res: AdminResponse) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  if (!requireAuth(req, res)) return;

  const { currentPassword, newPassword } = readJsonBody<{
    currentPassword?: string;
    newPassword?: string;
  }>(req);

  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ error: "新密码至少 6 位" });
  }

  const db = getServiceClient();
  const { data } = await db
    .from("kidami_admin_auth")
    .select("value")
    .eq("key", "admin_password_hash")
    .maybeSingle();
  const storedHash = data?.value ?? null;

  const currentOk = storedHash
    ? sha256Hex(currentPassword || "") === storedHash
    : currentPassword === process.env.ADMIN_PASSWORD;

  if (!currentOk) return res.status(401).json({ error: "当前密码不正确" });

  const nextHash = sha256Hex(newPassword);
  const { error } = await db
    .from("kidami_admin_auth")
    .upsert({ key: "admin_password_hash", value: nextHash, updated_at: new Date().toISOString() });

  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json({ ok: true });
}
