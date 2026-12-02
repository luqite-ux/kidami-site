-- ============================================================
-- Lock down write access on all KIDAMI tables + storage.
--
-- Background: kidami-admin-write.sql (now superseded) opened every
-- content table to `using (true) with check (true)` writes for the
-- anon role so the password-only admin panel could save data. Since
-- the public anon key ships inside the client bundle, that meant
-- anyone on the internet could insert/update/delete any row in any
-- KIDAMI table directly via the Supabase REST API, with no login
-- required at all.
--
-- The admin panel now writes through authenticated Vercel serverless
-- endpoints (/api/admin/*) using the service-role key, which bypasses
-- RLS entirely and never ships to the browser. So the anon role no
-- longer needs ANY write policy on these tables — run this only
-- after the new /api/admin/* endpoints are deployed and verified,
-- or the admin panel will stop working until that deploy lands.
-- ============================================================

-- ------------------------------------------------------------
-- 1. Dedicated table for the admin password hash, fully private.
--    (Previously stored in kidami_site_settings, which has a public
--    read policy — meaning anyone could read the password hash too.)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS kidami_admin_auth (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE kidami_admin_auth ENABLE ROW LEVEL SECURITY;
-- Intentionally no policies: anon/authenticated get zero access,
-- the service-role key used by /api/admin/* bypasses RLS.

INSERT INTO kidami_admin_auth (key, value)
SELECT 'admin_password_hash', value FROM kidami_site_settings WHERE key = 'admin_password_hash'
ON CONFLICT (key) DO UPDATE SET value = excluded.value;

DELETE FROM kidami_site_settings WHERE key = 'admin_password_hash';

-- ------------------------------------------------------------
-- 2. Drop every anon/public write policy on content tables.
--    Public SELECT policies from schema-kidami.sql are untouched.
-- ------------------------------------------------------------
DROP POLICY IF EXISTS "kidami_products_public_write" ON kidami_products;
DROP POLICY IF EXISTS "kidami_product_images_public_write" ON kidami_product_images;
DROP POLICY IF EXISTS "kidami_articles_public_write" ON kidami_articles;
DROP POLICY IF EXISTS "kidami_reviews_public_write" ON kidami_reviews;
DROP POLICY IF EXISTS "kidami_translations_public_write" ON kidami_translations;
DROP POLICY IF EXISTS "kidami_seo_public_write" ON kidami_seo_settings;
DROP POLICY IF EXISTS "kidami_geo_public_write" ON kidami_geo_settings;
DROP POLICY IF EXISTS "kidami_settings_public_write" ON kidami_site_settings;

-- These never worked anyway (auth.role() is always 'anon' for this app,
-- since it never signs in through Supabase Auth) — drop as dead weight.
DROP POLICY IF EXISTS "kidami_products_admin_write" ON kidami_products;
DROP POLICY IF EXISTS "kidami_product_images_admin_write" ON kidami_product_images;
DROP POLICY IF EXISTS "kidami_articles_admin_write" ON kidami_articles;
DROP POLICY IF EXISTS "kidami_reviews_admin_write" ON kidami_reviews;
DROP POLICY IF EXISTS "kidami_translations_admin_write" ON kidami_translations;
DROP POLICY IF EXISTS "kidami_seo_admin_write" ON kidami_seo_settings;
DROP POLICY IF EXISTS "kidami_geo_admin_write" ON kidami_geo_settings;
DROP POLICY IF EXISTS "kidami_settings_admin_write" ON kidami_site_settings;

-- ------------------------------------------------------------
-- 3. Visits: keep public INSERT (needed for client-side tracking),
--    drop public SELECT (traffic/referrer data shouldn't be world-readable).
--    The admin stats panel now reads via /api/admin/visits (service role).
-- ------------------------------------------------------------
DROP POLICY IF EXISTS "kidami_visits_select" ON kidami_visits;

-- ------------------------------------------------------------
-- 4. Storage: keep public read, drop public upload/update/delete.
--    New uploads go through /api/admin/upload-url (signed, time-limited,
--    path-scoped) instead of a blanket anon-write policy.
-- ------------------------------------------------------------
DROP POLICY IF EXISTS "kidami public upload" ON storage.objects;
DROP POLICY IF EXISTS "kidami public update" ON storage.objects;
DROP POLICY IF EXISTS "kidami public delete" ON storage.objects;
