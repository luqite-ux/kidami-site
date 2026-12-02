-- SUPERSEDED — do not run this file. It opened every KIDAMI table to
-- public (anon) writes, which let anyone on the internet modify or
-- delete site content via the Supabase REST API with no login at all.
-- See supabase/lockdown-admin-write.sql, which reverses these policies
-- and moves admin writes behind authenticated /api/admin/* endpoints.
--
-- Admin writes currently fail because the site uses a custom password,
-- not Supabase Auth. These policies let the existing /admin panel
-- save product images and other rows. Run once in the SQL editor.

drop policy if exists "kidami_products_admin_write" on kidami_products;
drop policy if exists "kidami_product_images_admin_write" on kidami_product_images;
drop policy if exists "kidami_articles_admin_write" on kidami_articles;
drop policy if exists "kidami_reviews_admin_write" on kidami_reviews;
drop policy if exists "kidami_translations_admin_write" on kidami_translations;
drop policy if exists "kidami_seo_admin_write" on kidami_seo_settings;
drop policy if exists "kidami_geo_admin_write" on kidami_geo_settings;
drop policy if exists "kidami_settings_admin_write" on kidami_site_settings;

drop policy if exists "kidami_products_public_write" on kidami_products;
drop policy if exists "kidami_product_images_public_write" on kidami_product_images;
drop policy if exists "kidami_articles_public_write" on kidami_articles;
drop policy if exists "kidami_reviews_public_write" on kidami_reviews;
drop policy if exists "kidami_translations_public_write" on kidami_translations;
drop policy if exists "kidami_seo_public_write" on kidami_seo_settings;
drop policy if exists "kidami_geo_public_write" on kidami_geo_settings;
drop policy if exists "kidami_settings_public_write" on kidami_site_settings;

create policy "kidami_products_public_write"
on kidami_products for all using (true) with check (true);

create policy "kidami_product_images_public_write"
on kidami_product_images for all using (true) with check (true);

create policy "kidami_articles_public_write"
on kidami_articles for all using (true) with check (true);

create policy "kidami_reviews_public_write"
on kidami_reviews for all using (true) with check (true);

create policy "kidami_translations_public_write"
on kidami_translations for all using (true) with check (true);

create policy "kidami_seo_public_write"
on kidami_seo_settings for all using (true) with check (true);

create policy "kidami_geo_public_write"
on kidami_geo_settings for all using (true) with check (true);

create policy "kidami_settings_public_write"
on kidami_site_settings for all using (true) with check (true);
