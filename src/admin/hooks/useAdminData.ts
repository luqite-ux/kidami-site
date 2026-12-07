import { useState, useEffect, useCallback } from "react";
import { adminFetch } from "../auth";

// Generic CRUD hook — all writes go through the authenticated /api/admin/table endpoint
// (service-role key stays server-side; the browser never gets write access to Supabase directly).
export function useTable<T extends { id: string }>(tableName: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch("/api/admin/table", { action: "list", table: tableName });
    if (!res.ok) setError((res.body as { error?: string })?.error || "加载失败");
    else setData(((res.body as { data?: T[] }).data ?? []) as T[]);
    setLoading(false);
  }, [tableName]);

  const create = useCallback(
    async (item: Omit<T, "id">) => {
      const res = await adminFetch("/api/admin/table", { action: "create", table: tableName, item });
      if (!res.ok) {
        setError((res.body as { error?: string })?.error || "保存失败");
        return null;
      }
      const created = (res.body as { data: T }).data;
      setData((prev) => [created, ...prev]);
      return created;
    },
    [tableName]
  );

  const update = useCallback(
    async (id: string, updates: Partial<T>) => {
      const res = await adminFetch("/api/admin/table", { action: "update", table: tableName, id, item: updates });
      if (!res.ok) {
        setError((res.body as { error?: string })?.error || "保存未生效：数据库拒绝了这次更新（权限策略）。");
        return null;
      }
      const updated = (res.body as { data: T }).data;
      setData((prev) => prev.map((d) => (d.id === id ? updated : d)));
      return updated;
    },
    [tableName]
  );

  const remove = useCallback(
    async (id: string) => {
      const res = await adminFetch("/api/admin/table", { action: "remove", table: tableName, id });
      if (!res.ok) {
        setError((res.body as { error?: string })?.error || "删除失败");
        return false;
      }
      setData((prev) => prev.filter((d) => d.id !== id));
      return true;
    },
    [tableName]
  );

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, fetch, create, update, remove };
}

// Product types
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "cars" | "games";
  skills: string[];
  age: string;
  tagline: string;
  keywords: string[];
  price_hint: string;
  image_url: string;
  rating: number;
  review_count: number;
  features: { icon: string; label: string; desc: string }[];
  specs: { label: string; value: string }[];
  education: string;
  amazon_url: string;
  walmart_url: string;
  is_active: boolean;
  sort_order: number;
}

export function useProducts() {
  return useTable<Product>("kidami_products");
}

export interface GiftPick {
  id: string;
  title: string;
  points: string[];
  cta: string;
  link_url: string;
  image_url: string;
  is_active: boolean;
  sort_order: number;
}

export function useGiftPicksAdmin() {
  return useTable<GiftPick>("kidami_gift_picks");
}

// Article types
export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  minutes: number;
  excerpt: string;
  content: string;
  image_url: string;
  is_published: boolean;
}

export function useArticles() {
  return useTable<Article>("kidami_articles");
}

// Review types
export interface Review {
  id: string;
  name: string;
  source: string;
  stars: number;
  text: string;
  product_name: string;
  is_approved: boolean;
}

export function useReviews() {
  return useTable<Review>("kidami_reviews");
}

// SEO types
export interface SeoSetting {
  id: string;
  page_path: string;
  lang_code: string;
  title: string;
  description: string;
  keywords: string[];
  og_title: string;
  og_description: string;
  og_image_url: string;
  canonical_url: string;
  robots_meta: string;
  priority: number;
  changefreq: string;
  is_active: boolean;
  json_ld: Record<string, unknown> | null;
}

export function useSeoSettings() {
  return useTable<SeoSetting>("kidami_seo_settings");
}

// GEO types
export interface GeoSetting {
  id: string;
  key: string;
  value: Record<string, unknown>;
  description: string;
}

export function useGeoSettings() {
  const [data, setData] = useState<GeoSetting[]>([]);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async () => {
    setLoading(true);
    const res = await adminFetch("/api/admin/geo", { action: "list" });
    if (res.ok) setData(((res.body as { data?: GeoSetting[] }).data ?? []) as GeoSetting[]);
    setLoading(false);
  }, []);

  const create = useCallback(async (item: Omit<GeoSetting, "id">) => {
    const res = await adminFetch("/api/admin/geo", { action: "create", ...item });
    if (res.ok) {
      const created = (res.body as { data: GeoSetting }).data;
      setData((prev) => [created, ...prev]);
    }
    return res.ok;
  }, []);

  const update = useCallback(async (key: string, value: Record<string, unknown>) => {
    const res = await adminFetch("/api/admin/geo", { action: "update", key, value });
    if (res.ok) await fetch();
    return res.ok;
  }, [fetch]);

  const remove = useCallback(async (key: string) => {
    const res = await adminFetch("/api/admin/geo", { action: "remove", key });
    if (res.ok) setData((prev) => prev.filter((d) => d.key !== key));
    return res.ok;
  }, []);

  useEffect(() => { fetch(); }, [fetch]);
  return { data, loading, fetch, create, update, remove };
}

// Site Settings
export function useSiteSettings() {
  const [data, setData] = useState<Record<string, string>>({});

  const fetch = useCallback(async () => {
    const res = await adminFetch("/api/admin/settings", { action: "list" });
    if (res.ok) setData((res.body as { data?: Record<string, string> }).data ?? {});
  }, []);

  const update = useCallback(async (key: string, value: string) => {
    const res = await adminFetch("/api/admin/settings", { action: "update", key, value });
    if (res.ok) setData((prev) => ({ ...prev, [key]: value }));
    return res.ok;
  }, []);

  const upsert = useCallback(async (key: string, value: string) => {
    const res = await adminFetch("/api/admin/settings", { action: "upsert", key, value });
    if (res.ok) setData((prev) => ({ ...prev, [key]: value }));
    return res.ok;
  }, []);

  useEffect(() => { fetch(); }, [fetch]);
  return { data, fetch, update, upsert };
}

export type VisitRow = {
  id: string;
  created_at: string;
  path: string;
  referrer: string;
  source: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  session_id: string;
};

export function useVisits(days = 30) {
  const [rows, setRows] = useState<VisitRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVisits = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await adminFetch(`/api/admin/visits?days=${days}`, undefined, "GET");
    if (!res.ok) setError((res.body as { error?: string })?.error || "加载失败");
    else setRows(((res.body as { data?: VisitRow[] }).data ?? []) as VisitRow[]);
    setLoading(false);
  }, [days]);

  useEffect(() => {
    fetchVisits();
  }, [fetchVisits]);

  return { rows, loading, error, fetchVisits };
}
