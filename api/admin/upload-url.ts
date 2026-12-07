import { type AdminRequest, type AdminResponse, getServiceClient, methodNotAllowed, readJsonBody, requireAuth } from "./_shared.js";

const ALLOWED_EXT = ["jpg", "jpeg", "png", "webp", "gif"];
const ALLOWED_FOLDERS = ["products", "articles", "gifts"];

export default async function handler(req: AdminRequest, res: AdminResponse) {
  if (req.method !== "POST") return methodNotAllowed(res, ["POST"]);
  if (!requireAuth(req, res)) return;

  const { folder, filename } = readJsonBody<{ folder?: string; filename?: string }>(req);
  const safeFolder = ALLOWED_FOLDERS.includes(folder || "") ? folder! : "products";
  const ext = (filename || "").split(".").pop()?.toLowerCase() || "jpg";
  const safeExt = ALLOWED_EXT.includes(ext) ? ext : "jpg";
  const path = `${safeFolder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

  const db = getServiceClient();
  const { data, error } = await db.storage.from("kidami-assets").createSignedUploadUrl(path);
  if (error || !data) return res.status(500).json({ error: error?.message || "无法创建上传地址" });

  res.status(200).json({ path: data.path, token: data.token });
}
