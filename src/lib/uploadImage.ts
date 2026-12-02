import { adminFetch } from "../admin/auth";

/** Upload a product/article image to Supabase Storage and return its public URL. */
export async function uploadPublicImage(
  file: File,
  folder = "products"
): Promise<{ url: string | null; error: string | null }> {
  const signed = await adminFetch("/api/admin/upload-url", { folder, filename: file.name });
  if (!signed.ok) {
    return { url: null, error: (signed.body as { error?: string })?.error || "无法获取上传地址" };
  }
  const { path, token } = signed.body as { path: string; token: string };

  const { supabase } = await import("./supabase");
  const { error } = await supabase.storage.from("kidami-assets").uploadToSignedUrl(path, token, file, {
    contentType: file.type || undefined,
  });

  if (error) {
    return { url: null, error: error.message };
  }

  const { data } = supabase.storage.from("kidami-assets").getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}
