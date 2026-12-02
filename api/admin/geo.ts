import { type AdminRequest, type AdminResponse, getServiceClient, methodNotAllowed, readJsonBody, requireAuth } from "./_shared.js";

type Body = {
  action?: "list" | "create" | "update" | "remove";
  key?: string;
  value?: Record<string, unknown>;
  description?: string;
};

export default async function handler(req: AdminRequest, res: AdminResponse) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  if (!requireAuth(req, res)) return;

  const { action, key, value, description } = readJsonBody<Body>(req);
  const db = getServiceClient();

  if (action === "list") {
    const { data, error } = await db.from("kidami_geo_settings").select("*");
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ data });
  }

  if (action === "create") {
    if (!key || !value) return res.status(400).json({ error: "缺少 key 或 value" });
    const { data, error } = await db
      .from("kidami_geo_settings")
      .insert({ key, value, description })
      .select()
      .single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ data });
  }

  if (action === "update") {
    if (!key || !value) return res.status(400).json({ error: "缺少 key 或 value" });
    const { error } = await db.from("kidami_geo_settings").update({ value }).eq("key", key);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ ok: true });
  }

  if (action === "remove") {
    if (!key) return res.status(400).json({ error: "缺少 key" });
    const { error } = await db.from("kidami_geo_settings").delete().eq("key", key);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ ok: true });
  }

  res.status(400).json({ error: "未知操作" });
}
