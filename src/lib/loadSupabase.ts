/** Dynamic import so the public page can paint before the Supabase library downloads. */
export function loadSupabase() {
  return import("./supabase");
}
