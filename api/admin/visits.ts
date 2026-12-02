import { type AdminRequest, type AdminResponse, getServiceClient, methodNotAllowed, requireAuth } from "./_shared.js";

export default async function handler(req: AdminRequest, res: AdminResponse) {
  if (req.method !== "GET") return methodNotAllowed(res, ["GET"]);
  if (!requireAuth(req, res)) return;

  const daysParam = Array.isArray(req.query?.days) ? req.query.days[0] : req.query?.days;
  const days = Number(daysParam) > 0 ? Number(daysParam) : 30;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  const db = getServiceClient();
  const { data, error } = await db
    .from("kidami_visits")
    .select("*")
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(5000);

  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json({ data });
}
