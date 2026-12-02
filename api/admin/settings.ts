import { type AdminRequest, type AdminResponse, getServiceClient, methodNotAllowed, readJsonBody, requireAuth } from "./_shared.js";

type Body = {
  action?: "list" | "update" | "upsert";
  key?: string;
  value?: string;
};

export default async function handler(req: AdminRequest, res: AdminResponse) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  if (!requireAuth(req, res)) return;

  const { action, key, value } = readJsonBody<Body>(req);
  const db = getServiceClient();

  if (action === "list") {
    const { data, error } = await db.from("kidami_site_settings").select("key, value");
    if (error) return res.status(500).json({ error: error.message });
    const map: Record<string, string> = {};
    for (const row of data ?? []) map[row.key] = row.value;
    return res.status(200).json({ data: map });
  }

  if (!key || value === undefined) return res.status(400).json({ error: "缺少 key 或 value" });

  if (action === "update") {
    const { error } = await db.from("kidami_site_settings").update({ value }).eq("key", key);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ ok: true });
  }

  if (action === "upsert") {
    const { data: existing } = await db.from("kidami_site_settings").select("key").eq("key", key).maybeSingle();
    if (existing) {
      const { error } = await db.from("kidami_site_settings").update({ value }).eq("key", key);
      if (error) return res.status(500).json({ error: error.message });
    } else {
      const { error } = await db.from("kidami_site_settings").insert({ key, value, description: "Admin setting" });
      if (error) return res.status(500).json({ error: error.message });
    }
    return res.status(200).json({ ok: true });
  }

  res.status(400).json({ error: "未知操作" });
}
