-- The "public upload/update/delete" policies below are SUPERSEDED — do not
-- re-run them. They let anyone on the internet overwrite or delete any file
-- in the bucket. See supabase/lockdown-admin-write.sql, which drops those
-- three policies; uploads now go through the signed-URL /api/admin/upload-url
-- endpoint instead. The public READ policy and bucket creation below are
-- still correct and safe to keep.
--
-- Create a public Storage bucket for KIDAMI product / media uploads (run in Supabase SQL editor once)

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'kidami-assets',
  'kidami-assets',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set public = true;

drop policy if exists "kidami public read" on storage.objects;
drop policy if exists "kidami public upload" on storage.objects;
drop policy if exists "kidami public update" on storage.objects;
drop policy if exists "kidami public delete" on storage.objects;

create policy "kidami public read"
on storage.objects for select
using (bucket_id = 'kidami-assets');

create policy "kidami public upload"
on storage.objects for insert
with check (bucket_id = 'kidami-assets');

create policy "kidami public update"
on storage.objects for update
using (bucket_id = 'kidami-assets');

create policy "kidami public delete"
on storage.objects for delete
using (bucket_id = 'kidami-assets');
