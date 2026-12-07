-- Extra homepage cards under "Find the right gift, faster".
-- Public can read active rows. Admin writes go through /api/admin/table.

CREATE TABLE IF NOT EXISTS kidami_gift_picks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  points TEXT[] NOT NULL DEFAULT '{}',
  cta TEXT NOT NULL DEFAULT 'Shop now',
  link_url TEXT NOT NULL,
  image_url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE kidami_gift_picks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "kidami_gift_picks_public_read" ON kidami_gift_picks;
CREATE POLICY "kidami_gift_picks_public_read"
ON kidami_gift_picks FOR SELECT USING (is_active = true);
