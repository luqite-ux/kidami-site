import { useState, useEffect } from "react";
import { loadSupabase } from "../lib/loadSupabase";
import { products as staticProducts } from "../data/products";

// Products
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
}

export function useProducts(category?: string) {
  // Seed with static catalog so pages render instantly; Supabase data replaces it.
  const fallback = (category
    ? staticProducts.filter((p) => p.category === category)
    : staticProducts) as unknown as Product[];
  const [products, setProducts] = useState<Product[]>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const seed = (category
      ? staticProducts.filter((p) => p.category === category)
      : staticProducts) as unknown as Product[];
    setProducts(seed);
    setLoading(true);
    let cancel = false;
    void loadSupabase().then(({ supabase, TABLES }) => {
      if (cancel) return;
      let q = supabase.from(TABLES.products).select("*").eq("is_active", true).order("sort_order");
      if (category) q = q.eq("category", category);
      void q.then(({ data, error }) => {
        if (cancel) return;
        if (!error && data && data.length > 0) setProducts(data as Product[]);
        setLoading(false);
      });
    });
    return () => {
      cancel = true;
    };
  }, [category]);

  return { products, loading };
}

export function useProduct(slug: string) {
  const [product, setProduct] = useState<Product | null>(
    () => (staticProducts.find((p) => p.slug === slug) as unknown as Product) ?? null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProduct((staticProducts.find((p) => p.slug === slug) as unknown as Product) ?? null);
    setLoading(true);
    let cancel = false;
    void loadSupabase().then(({ supabase, TABLES }) => {
      if (cancel) return;
      void supabase
        .from(TABLES.products)
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .single()
        .then(({ data, error }) => {
          if (cancel) return;
          if (!error && data) setProduct(data as Product);
          setLoading(false);
        });
    });
    return () => {
      cancel = true;
    };
  }, [slug]);

  return { product, loading };
}

// Articles
export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  minutes: number;
  excerpt: string;
  content: string;
  image_url: string;
}

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void loadSupabase().then(({ supabase, TABLES }) => {
      void supabase
        .from(TABLES.articles)
        .select("*")
        .eq("is_published", true)
        .then(({ data, error }) => {
          if (!error && data) setArticles(data as Article[]);
          setLoading(false);
        });
    });
  }, []);

  return { articles, loading };
}

// Reviews
export interface Review {
  id: string;
  name: string;
  source: string;
  stars: number;
  text: string;
  product_name: string;
  image_url?: string;
}

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    void loadSupabase().then(({ supabase, TABLES }) => {
      void supabase
        .from(TABLES.reviews)
        .select("*")
        .eq("is_approved", true)
        .then(({ data, error }) => {
          if (!error && data) setReviews(data as Review[]);
        });
    });
  }, []);

  return reviews;
}

// SEO
export interface SeoData {
  page_path: string;
  title: string;
  description: string;
  keywords: string[];
  og_title: string;
  og_description: string;
  og_image_url: string;
  canonical_url: string;
  robots_meta: string;
  json_ld: Record<string, unknown>;
}

export function useSeo(pagePath: string, lang: string = "en") {
  const [seo, setSeo] = useState<SeoData | null>(null);

  useEffect(() => {
    void loadSupabase().then(({ supabase, TABLES }) => {
      void supabase
        .from(TABLES.seoSettings)
        .select("*")
        .eq("page_path", pagePath)
        .eq("lang_code", lang)
        .eq("is_active", true)
        .single()
        .then(({ data, error }) => {
          if (!error && data) setSeo(data as SeoData);
        });
    });
  }, [pagePath, lang]);

  return seo;
}

// Site Settings
export function useSiteSetting(key: string): string {
  const [value, setValue] = useState("");

  useEffect(() => {
    void loadSupabase().then(({ supabase, TABLES }) => {
      void supabase
        .from(TABLES.siteSettings)
        .select("value")
        .eq("key", key)
        .single()
        .then(({ data, error }) => {
          if (!error && data) setValue(data.value);
        });
    });
  }, [key]);

  return value;
}

// GEO Settings
export interface GeoData {
  key: string;
  value: Record<string, unknown>;
}

export function useGeoSettings() {
  const [geo, setGeo] = useState<GeoData[]>([]);

  useEffect(() => {
    void loadSupabase().then(({ supabase, TABLES }) => {
      void supabase
        .from(TABLES.geoSettings)
        .select("*")
        .then(({ data, error }) => {
          if (!error && data) setGeo(data as GeoData[]);
        });
    });
  }, []);

  return geo;
}

export interface GiftPick {
  id: string;
  title: string;
  points: string[];
  cta: string;
  link_url: string;
  image_url: string;
  sort_order: number;
}

const AMAZON_GIFT =
  "https://www.amazon.com/stores/KIDAMI/page/546B9750-2336-4B85-8F2F-2C57C2997542";

export const fallbackGiftPicks: GiftPick[] = [
  {
    id: "siblings",
    title: "For Siblings",
    points: ["Share the track", "Built for two", "Gift-ready box"],
    cta: "Shop this gift",
    link_url: AMAZON_GIFT,
    image_url: "/images/scene-family-table.jpg",
    sort_order: 1,
  },
  {
    id: "travel",
    title: "For Travel Days",
    points: ["Folds flat", "Magnetic pieces", "No batteries"],
    cta: "Shop this gift",
    link_url: AMAZON_GIFT,
    image_url: "/images/carousel-kids-games.jpg",
    sort_order: 2,
  },
  {
    id: "first-cars",
    title: "For First Cars",
    points: ["Ages 3+", "Pull-back play", "Opening doors"],
    cta: "Shop this gift",
    link_url: AMAZON_GIFT,
    image_url: "/images/carousel-kids-table.jpg",
    sort_order: 3,
  },
  {
    id: "stocking",
    title: "Stocking Stuffers",
    points: ["Small enough to wrap", "Collector colors", "Ready to give"],
    cta: "Shop this gift",
    link_url: AMAZON_GIFT,
    image_url: "/images/carousel-mom-daughters.png",
    sort_order: 4,
  },
];

export function useGiftPicks() {
  const [picks, setPicks] = useState<GiftPick[]>(fallbackGiftPicks);

  useEffect(() => {
    void loadSupabase().then(({ supabase, TABLES }) => {
      void supabase
        .from(TABLES.giftPicks)
        .select("id,title,points,cta,link_url,image_url,sort_order")
        .eq("is_active", true)
        .order("sort_order")
        .then(({ data, error }) => {
          if (!error && data && data.length > 0) setPicks(data as GiftPick[]);
        });
    });
  }, []);

  return picks;
}
