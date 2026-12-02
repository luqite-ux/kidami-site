import { ALLOWED_TABLES, type AdminRequest, type AdminResponse, getServiceClient, methodNotAllowed, readJsonBody, requireAuth, type AllowedTable } from "./_shared.js";

type Body = {
  action?: "list" | "create" | "update" | "remove";
  table?: string;
  id?: string;
  item?: Record<string, unknown>;
};

function isAllowedTable(table: unknown): table is AllowedTable {
  return typeof table === "string" && (ALLOWED_TABLES as readonly string[]).includes(table);
}

export default async function handler(req: AdminRequest, res: AdminResponse) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  if (!requireAuth(req, res)) return;

  const { action, table, id, item } = readJsonBody<Body>(req);
  if (!isAllowedTable(table)) return res.status(400).json({ error: "非法的表名" });

  const db = getServiceClient();

  if (action === "list") {
    const { data, error } = await db.from(table).select("*").order("created_at", { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ data });
  }

  if (action === "create") {
    if (!item) return res.status(400).json({ error: "缺少数据" });
    const { data, error } = await db.from(table).insert(item).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ data });
  }

  if (action === "update") {
    if (!id || !item) return res.status(400).json({ error: "缺少 id 或数据" });
    const rest = { ...item };
    delete rest.id;
    delete rest.created_at;
    delete rest.updated_at;
    const { data, error } = await db.from(table).update(rest).eq("id", id).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ data });
  }

  if (action === "remove") {
    if (!id) return res.status(400).json({ error: "缺少 id" });
    const { error } = await db.from(table).delete().eq("id", id);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ ok: true });
  }

  res.status(400).json({ error: "未知操作" });
}
