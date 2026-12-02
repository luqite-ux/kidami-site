import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

const SITE = "https://kidami-ent.com";
const AMAZON =
  "https://www.amazon.com/stores/KIDAMI/page/546B9750-2336-4B85-8F2F-2C57C2997542";
const WALMART = "https://www.walmart.com/seller/10003181114";

const dist = path.resolve("dist");
const indexPath = path.join(dist, "index.html");
if (!fs.existsSync(indexPath)) {
  console.error("dist/index.html missing");
  process.exit(1);
}
const baseHtml = fs.readFileSync(indexPath, "utf8");

// Same public anon key the client bundle ships with — read-only, scoped by RLS.
const supabaseUrl =
  process.env.VITE_SUPABASE_URL || "https://yklxtfilguqyfrxzfgzh.supabase.co";
const supabaseKey =
  process.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlrbHh0ZmlsZ3VxeWZyeHpmZ3poIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NjUzMTQsImV4cCI6MjA5MzA0MTMxNH0.KNHmYia2iigQFyH1xzlhsvK1wOwhMcof3_xQGNHPQd8";
const supabase = createClient(supabaseUrl, supabaseKey);

const CATEGORY_LABEL = { cars: "Die-cast toy cars", games: "Educational board games" };

function priceRange(priceHint) {
  const nums = (priceHint || "").match(/[\d.]+/g) || [];
  const low = nums[0] || "0";
  const high = nums[nums.length - 1] || low;
  return { low, high };
}

function toParagraphs(content) {
  const text = (content || "").trim();
  if (!text) return [];
  const blocks = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return blocks.length > 0 ? blocks : [text];
}

function isoDate(value) {
  return (value || new Date().toISOString()).slice(0, 10);
}

// Pull live content straight from the same tables the admin panel edits and the
// SPA renders, so the crawler-visible prerendered pages never drift from what's
// actually on the site.
const { data: dbProducts, error: productsError } = await supabase
  .from("kidami_products")
  .select("*")
  .eq("is_active", true)
  .order("sort_order");
if (productsError || !dbProducts || dbProducts.length === 0) {
  console.error("Failed to load products from Supabase for prerendering:", productsError?.message);
  process.exit(1);
}
const products = dbProducts.map((p) => {
  const { low, high } = priceRange(p.price_hint);
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    image: p.image_url,
    age: p.age,
    category: CATEGORY_LABEL[p.category] || p.category,
    low,
    high,
    rating: p.rating,
    reviews: p.review_count,
    education: p.education,
  };
});

const { data: dbArticles, error: articlesError } = await supabase
  .from("kidami_articles")
  .select("*")
  .eq("is_published", true)
  .order("created_at");
if (articlesError || !dbArticles || dbArticles.length === 0) {
  console.error("Failed to load articles from Supabase for prerendering:", articlesError?.message);
  process.exit(1);
}
const articles = dbArticles.map((a) => ({
  slug: a.slug,
  title: a.title,
  excerpt: a.excerpt,
  image: a.image_url,
  datePublished: isoDate(a.published_at || a.created_at),
  dateModified: isoDate(a.updated_at),
  body: toParagraphs(a.content),
}));

const faqItems = [
  {
    q: "What are the cars made of?",
    a: "KIDAMI die-cast cars are crafted from high-quality zinc-alloy metal bodies, combined with durable, BPA-free plastic details. The paint is chip-resistant and designed to withstand everyday play, making them ideal for young collectors.",
  },
  {
    q: "Do the cars need batteries?",
    a: "No batteries are required. Every KIDAMI die-cast car uses a pull-back friction motor: pull the car backward, release, and it rolls forward. Play continues on trips and at home without chargers, and there is no battery compartment for small children to open.",
  },
  {
    q: "How big are the die-cast cars?",
    a: "Most cars are 1:64 scale — pocket-sized for small hands, gift boxes and travel bags. Exact measurements are listed on each product page and on the matching Amazon / Walmart listing.",
  },
  {
    q: "Are the board games magnetic?",
    a: "Yes. Travel games use magnetic pieces and folding boards so they stay in place on planes, trains and restaurant tables.",
  },
  {
    q: "Do the board games fold?",
    a: "Yes. KIDAMI magnetic boards fold flat so they slip into a backpack, carry-on or glove box. Combined with magnetic pieces that stay on the board, they are built for planes, trains, restaurants and hotel rooms.",
  },
  {
    q: "What age are the toy cars for?",
    a: "KIDAMI die-cast metal toy cars are designed for ages 3 and up. The scale, rounded edges and certified materials match preschool hands, while older kids still enjoy collecting, racing and pretend-play city scenes.",
  },
  {
    q: "What age are the board games for?",
    a: "Magnetic travel board games such as Ludo and Snakes & Ladders are designed for ages 6 and up. Rules stay simple enough for early readers, and adults can play along at family game night without a separate kids version.",
  },
  {
    q: "Cars or board games as a first gift?",
    a: "Ages 3–5: start with die-cast cars. Ages 6+: magnetic board games are great for travel and family nights.",
  },
  {
    q: "Which safety standards do you meet?",
    a: "Products are tested to ASTM F963 and issued CPC certificates by accredited labs. We also align with CPSIA and EU EN71 toy-safety requirements.",
  },
  {
    q: "Where can I view certificates?",
    a: "Email support@kidami-ent.com with the product name or Amazon / Walmart order ID and we will send the matching lab report.",
  },
  {
    q: "Are KIDAMI toys safe for young children?",
    a: "Absolutely. All materials are non-toxic and BPA-free. Paints are lead-free and chip-resistant. Every production batch is verified by third-party laboratories to ensure compliance with both US (ASTM F963, CPSIA) and EU (EN71) safety standards.",
  },
  {
    q: "Where should I buy?",
    a: "Buy from our official Amazon store or Walmart seller page using the buttons on this site. Official listings with tracking and returns live on both platforms.",
  },
  {
    q: "Is this the official KIDAMI site?",
    a: "Yes. kidami-ent.com is the official brand site. Shopping and returns happen on Amazon and Walmart.",
  },
  {
    q: "How do returns work?",
    a: "30-day returns via Amazon / Walmart — use the order page on the store where you purchased. Marketplace support is available 24/7 for shipping and refunds.",
  },
  {
    q: "What if a toy arrives damaged?",
    a: "Contact Amazon or Walmart customer service for the order, or email support@kidami-ent.com. We inspect every unit before it ships.",
  },
  {
    q: "What is your warranty policy?",
    a: "We stand behind our quality. If a product has a manufacturing defect, contact us within 90 days of purchase with photos and proof of order. We will arrange a replacement or refund at no extra cost to you.",
  },
];

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function absoluteUrl(src) {
  return /^https?:\/\//.test(src) ? src : `${SITE}${src}`;
}

function amazonUrl(slug) {
  return `${AMAZON}?utm_source=kidami_site&utm_medium=cta&utm_campaign=brand_portal&utm_content=${slug}`;
}

function crumbs(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function faqPageLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function productLd(p) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.tagline,
    image: absoluteUrl(p.image),
    sku: p.slug,
    brand: { "@type": "Brand", name: "KIDAMI" },
    category: p.category,
    audience: { "@type": "PeopleAudience", suggestedMinAge: p.age.replace("+", "") },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: p.rating,
      reviewCount: p.reviews,
    },
    offers: [
      {
        "@type": "Offer",
        url: amazonUrl(p.slug),
        priceCurrency: "USD",
        price: p.low,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: "Amazon" },
      },
      {
        "@type": "Offer",
        url: WALMART,
        priceCurrency: "USD",
        price: p.low,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: "Walmart" },
      },
    ],
  };
}

function articleLd(a) {
  const url = `${SITE}/learn/${a.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    image: absoluteUrl(a.image),
    url,
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    author: { "@type": "Organization", name: "KIDAMI" },
    publisher: {
      "@type": "Organization",
      name: "KIDAMI",
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleBody: a.body.join(" "),
  };
}

function nav() {
  return `<header><nav>
  <a href="/">Home</a>
  <a href="/products">Products</a>
  <a href="/learn">STEM &amp; Learning</a>
  <a href="/about">About Us / Our Story</a>
  <a href="/faq">FAQ</a>
  <a href="/contact">Contact</a>
  <a href="/privacy">Privacy Policy</a>
  <a href="/terms">Terms of Service</a>
  <a href="/wholesale">Wholesale</a>
  <a href="/video">Brand Video</a>
</nav></header>`;
}

function trustFooter() {
  return `<footer>
  <p><a href="/about">About Us / Our Story</a></p>
  <p><a href="/privacy">Privacy Policy</a></p>
  <p><a href="/terms">Terms of Service</a></p>
  <p><a href="mailto:support@kidami-ent.com">support@kidami-ent.com</a></p>
</footer>`;
}

function faqHtml() {
  return faqItems
    .map(
      (item) =>
        `<section><h2>${esc(item.q)}</h2><p>${esc(item.a)}</p></section>`
    )
    .join("\n");
}

function homeBody() {
  return `${nav()}
<main>
  <h1>A Companion of Childhood, A Keeper of Memories. Premium zinc-alloy toy cars &amp; magnetic board games</h1>
  <p>KIDAMI crafts premium zinc-alloy die cast metal toy cars for ages 3+ — pull back cars with opening doors, 1:64 diecast gift sets with storage cases — and magnetic travel board games for ages 6+, including ludo board games and snakes and ladders. Every batch is tested to ASTM F963 and issued a CPC certificate; we also align with CPSIA and EU EN71. Shop official listings on Amazon and Walmart with 30-day marketplace returns.</p>
  <p>Since 2016 we have made toys for play, for memories, and for a childhood worth keeping. The name KIDAMI comes from Kid + Ami — French for friend. We are a friend to children and a guardian of their childhood. Toys Worth Keeping. Premium zinc-alloy toy cars &amp; magnetic board games. KIDAMI — a friend to children since 2016.</p>
  <p>Die-cast cars use a pull-back friction motor, so there are no batteries, no chargers, and no battery compartments. Magnetic boards fold flat and keep pieces in place on planes, trains and restaurant tables — screen-free travel play that actually survives the trip. Parents, grandparents and collectors use KIDAMI as birthday gifts, family-night games and first metal-car collections.</p>
  <h2>STEM &amp; Learning articles</h2>
  <p>Practical guides for parents, grounded in child-development research. The health-check crawler and families can open each article from the homepage.</p>
  <ul>
    ${articles
      .map(
        (a) =>
          `<li><a href="/learn/${a.slug}">${esc(a.title)}</a> — ${esc(a.excerpt)}</li>`
      )
      .join("\n    ")}
  </ul>
  <h2>Shop KIDAMI products</h2>
  <ul>
    ${products
      .map(
        (p) =>
          `<li><a href="/products/${p.slug}">${esc(p.name)}</a> — ${esc(p.tagline)} Ages ${esc(p.age)}. Typical price USD ${p.low}–${p.high}.</li>`
      )
      .join("\n    ")}
  </ul>
  <h2>Frequently asked questions</h2>
  ${faqHtml()}
</main>
${trustFooter()}`;
}

function aboutBody() {
  return `${nav()}
<main>
  <h1>About Us / Our Story</h1>
  <p>A companion of childhood, a keeper of memories. KIDAMI is a children's toy brand founded in 2016. We craft premium, safe, educational toys — die-cast metal cars and magnetic board games — so the toys a child loves can become part of who they become.</p>
  <h2>How we got here</h2>
  <p><strong>2016 — A simple, heartfelt wish.</strong> KIDAMI was born from one idea: give children a toy worth treasuring — worth keeping in both hand and memory. While the toy industry raced toward louder, faster and cheaper, we chose to slow down and make things right.</p>
  <p><strong>The name — Kid + Ami.</strong> KIDAMI comes from two words: Kid, and Ami — French for friend. We are a friend to every child, and a guardian of their childhood memories.</p>
  <p><strong>Today — Trusted worldwide.</strong> Families across Amazon and Walmart now play with KIDAMI toys, and every product still passes individual inspection before it leaves our factory. Materials are zinc-alloy and BPA-free plastics; paints are lead-free; safety files include ASTM F963 and CPC.</p>
  <p>Our mission: crafted with care, delivered with heart, built for joy that lasts. Our vision is more than a brand — a shared symbol of childhood across borders and generations.</p>
  <p><a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms of Service</a> · <a href="/contact">Contact</a></p>
</main>
${trustFooter()}`;
}

function privacyBody() {
  return `${nav()}
<main>
  <h1>Privacy Policy</h1>
  <p>Last updated: August 2026. This Privacy Policy explains how KIDAMI collects, uses and protects personal information when you visit kidami-ent.com.</p>
  <h2>1. Information We Collect</h2>
  <p>We collect contact information when you submit feedback (name, email, topic, message); anonymous usage data about pages visited; and email addresses voluntarily provided for our newsletter.</p>
  <h2>2. How We Use Your Information</h2>
  <p>We respond to questions, send newsletters only if you opt in, improve the website and products, and protect the site from fraud.</p>
  <h2>3. Information Sharing</h2>
  <p>KIDAMI does not sell, trade, or rent your personal information. We only share data with trusted providers who help us host, analyse or deliver email, under confidentiality agreements.</p>
  <h2>4. Cookies &amp; Tracking</h2>
  <p>We use cookies to understand how visitors use the site. You may disable cookies in your browser. We do not track you across unrelated websites.</p>
  <h2>5. Data Security</h2>
  <p>We use industry-standard measures to protect personal information. No internet transmission is 100% secure.</p>
  <h2>6. Children's Privacy</h2>
  <p>Our products are designed for children, but this website is intended for parents and guardians. We do not knowingly collect personal information from children under 13.</p>
  <h2>7. Your Rights</h2>
  <p>You may request access, correction or deletion by emailing support@kidami-ent.com.</p>
  <h2>8. Changes &amp; Contact</h2>
  <p>Updates will be posted on this page. Questions: support@kidami-ent.com.</p>
</main>
${trustFooter()}`;
}

function termsBody() {
  return `${nav()}
<main>
  <h1>Terms of Service</h1>
  <p>Last updated: August 2026. By using kidami-ent.com you agree to these Terms of Service.</p>
  <h2>1. Acceptance of Terms</h2>
  <p>If you do not agree, discontinue use of the website.</p>
  <h2>2. About KIDAMI</h2>
  <p>KIDAMI is a toy brand specializing in die cast metal toy cars and magnetic educational board games, sold through Amazon and Walmart. This site is the official brand portal for product information, educational content and customer support.</p>
  <h2>3. Product Purchases</h2>
  <p>Purchases are processed by Amazon and Walmart. KIDAMI does not take payment on this website. Marketplace terms apply at checkout.</p>
  <h2>4. Intellectual Property</h2>
  <p>Text, images, logos and product descriptions on this site belong to KIDAMI or its licensors.</p>
  <h2>5. Product Safety</h2>
  <p>Products meet ASTM F963 and CPC standards. Parents remain responsible for choosing age-appropriate toys and supervising play.</p>
  <h2>6. Contact</h2>
  <p>Questions about these Terms of Service: support@kidami-ent.com.</p>
</main>
${trustFooter()}`;
}

function faqBody() {
  return `${nav()}
<main>
  <h1>FAQ — KIDAMI Die Cast Cars &amp; Magnetic Board Games</h1>
  <p>Products, materials, age, safety certificates, where to buy, returns and warranty. Sixteen detailed answers for parents and retailers.</p>
  ${faqHtml()}
</main>
${trustFooter()}`;
}

function productsIndexBody() {
  return `${nav()}
<main>
  <h1>KIDAMI Products — Die Cast Metal Toy Cars &amp; Magnetic Travel Board Games</h1>
  <p>Browse the full collection. Cars for ages 3+ with pull-back motors and opening doors. Magnetic board games for ages 6+ that fold for travel.</p>
  <ul>
    ${products
      .map(
        (p) =>
          `<li><a href="/products/${p.slug}">${esc(p.name)}</a><p>${esc(p.tagline)}</p><p>${esc(p.education)}</p></li>`
      )
      .join("\n    ")}
  </ul>
</main>
${trustFooter()}`;
}

function productBody(p) {
  return `${nav()}
<main>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> / <a href="/products">Products</a> / <span>${esc(p.name)}</span>
  </nav>
  <h1>${esc(p.name)}</h1>
  <p>${esc(p.tagline)}</p>
  <p>Ages ${esc(p.age)}. Typical price USD ${p.low}–${p.high}. ASTM F963 and CPC certified. Available on Amazon and Walmart.</p>
  <p>${esc(p.education)}</p>
  <p>
    <a href="${esc(amazonUrl(p.slug))}">Buy on Amazon</a>
    · <a href="${WALMART}">Shop on Walmart</a>
  </p>
</main>
${trustFooter()}`;
}

function learnIndexBody() {
  return `${nav()}
<main>
  <h1>STEM &amp; Learning — Play Ideas Backed by Child-Development Science</h1>
  <p>Articles and guides on play-based learning: how die-cast cars build fine motor skills, why board games teach logic and probability, and how to choose screen-free travel toys.</p>
  <ul>
    ${articles
      .map(
        (a) =>
          `<li><a href="/learn/${a.slug}">${esc(a.title)}</a> — ${esc(a.excerpt)}</li>`
      )
      .join("\n    ")}
  </ul>
</main>
${trustFooter()}`;
}

function articleBody(a) {
  return `${nav()}
<main>
  <nav aria-label="Breadcrumb">
    <a href="/">Home</a> / <a href="/learn">STEM &amp; Learning</a> / <span>${esc(a.title)}</span>
  </nav>
  <article>
    <h1>${esc(a.title)}</h1>
    <p>${esc(a.excerpt)}</p>
    ${a.body.map((p) => `<p>${esc(p)}</p>`).join("\n    ")}
  </article>
</main>
${trustFooter()}`;
}

function simpleBody(h1, paragraphs) {
  return `${nav()}
<main>
  <h1>${h1}</h1>
  ${paragraphs.map((p) => `<p>${p}</p>`).join("\n  ")}
</main>
${trustFooter()}`;
}

function setRoot(html, inner) {
  if (!html.includes("<!--spa-root-->")) {
    throw new Error("missing spa-root marker in dist/index.html");
  }
  return html.replace(
    /<!--spa-root-->[\s\S]*?<!--\/spa-root-->/,
    `<!--spa-root-->\n${inner}\n    <!--/spa-root-->`
  );
}

function setTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
}

function setMetaContent(html, attr, value) {
  const re = new RegExp(`(<meta ${attr} content=")[^"]*("\\s*/?>)`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function setCanonical(html, url) {
  return html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`
  );
}

function injectLd(html, obj) {
  const tag = `    <script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n    </script>\n`;
  return html.replace("</head>", `${tag}  </head>`);
}

function applyPage(spec) {
  let html = baseHtml;
  html = setRoot(html, spec.body);
  html = setTitle(html, spec.title);
  html = setMetaContent(html, 'name="description"', spec.description);
  html = setMetaContent(html, 'property="og:title"', spec.title);
  html = setMetaContent(html, 'property="og:description"', spec.description);
  html = setMetaContent(html, 'property="og:url"', spec.url);
  html = setCanonical(html, spec.url);
  for (const ld of spec.jsonLd || []) html = injectLd(html, ld);
  return html;
}

function writePage(route, spec) {
  const dest =
    route === "" || route === "/"
      ? indexPath
      : path.join(dist, `${route}.html`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, applyPage(spec));
  console.log("wrote", route === "" ? "index.html" : `${route}.html`);
}

const pages = {
  "": {
    title: "KIDAMI — Die Cast Metal Toy Cars & Magnetic Travel Board Games for Kids",
    description:
      "KIDAMI crafts die cast metal toy cars (ages 3+) — pull back cars with opening doors, 1:64 diecast cars gift sets — and magnetic travel board games (ages 6+) like ludo and snakes and ladders. ASTM F963 & CPC certified.",
    url: `${SITE}/`,
    body: homeBody(),
    jsonLd: [faqPageLd()],
  },
  about: {
    title: "About Us / Our Story | KIDAMI",
    description:
      "Founded in 2016, KIDAMI (Kid + Ami, French for friend) crafts premium, safe, educational die-cast cars and magnetic board games. About Us / Our Story.",
    url: `${SITE}/about`,
    body: aboutBody(),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "About Us / Our Story", url: `${SITE}/about` },
      ]),
    ],
  },
  faq: {
    title: "FAQ | KIDAMI Die Cast Cars & Magnetic Board Games",
    description:
      "Sixteen KIDAMI FAQs: materials, batteries, size, age, ASTM F963 / CPC certificates, Amazon and Walmart buying, returns and warranty.",
    url: `${SITE}/faq`,
    body: faqBody(),
    jsonLd: [
      faqPageLd(),
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "FAQ", url: `${SITE}/faq` },
      ]),
    ],
  },
  contact: {
    title: "Contact KIDAMI — Email & Support",
    description:
      "Contact KIDAMI at support@kidami-ent.com. Questions about safety, shipping, replacements or wholesale.",
    url: `${SITE}/contact`,
    body: simpleBody(
      "Contact KIDAMI",
      [
        "Email <a href=\"mailto:support@kidami-ent.com\">support@kidami-ent.com</a>. We usually reply within 2 business days.",
        "Shopping, tracking and 30-day returns are handled on Amazon and Walmart.",
      ]
    ),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Contact", url: `${SITE}/contact` },
      ]),
    ],
  },
  privacy: {
    title: "Privacy Policy | KIDAMI",
    description:
      "KIDAMI privacy policy — how we collect, use and protect your personal information when you visit our website.",
    url: `${SITE}/privacy`,
    body: privacyBody(),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Privacy Policy", url: `${SITE}/privacy` },
      ]),
    ],
  },
  terms: {
    title: "Terms of Service | KIDAMI",
    description:
      "KIDAMI terms of service — rules for using our website, purchasing products, and interacting with our brand.",
    url: `${SITE}/terms`,
    body: termsBody(),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Terms of Service", url: `${SITE}/terms` },
      ]),
    ],
  },
  products: {
    title: "KIDAMI Products — Die Cast Cars & Magnetic Board Games",
    description:
      "Shop KIDAMI die cast metal toy cars (ages 3+) and magnetic travel board games (ages 6+). Official Amazon and Walmart listings.",
    url: `${SITE}/products`,
    body: productsIndexBody(),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Products", url: `${SITE}/products` },
      ]),
    ],
  },
  explore: {
    title: "Inspiration Library | KIDAMI",
    description:
      "Shop KIDAMI toys by play skill — hands-on, outdoor, early learning and family time.",
    url: `${SITE}/explore`,
    body: simpleBody("Inspiration Library", [
      "Four play skills: hands-on fine motor cars, outdoor adventure trucks, early-learning number games, and family-time magnetic boards.",
      ...products.map(
        (p) => `<a href="/products/${p.slug}">${esc(p.name)}</a> — ${esc(p.tagline)}`
      ),
    ]),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Inspiration", url: `${SITE}/explore` },
      ]),
    ],
  },
  learn: {
    title: "STEM & Learning | KIDAMI",
    description:
      "Play-based learning articles: die-cast cars and fine motor STEM, magnetic ludo family night, screen-free travel games.",
    url: `${SITE}/learn`,
    body: learnIndexBody(),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "STEM & Learning", url: `${SITE}/learn` },
      ]),
    ],
  },
  wholesale: {
    title: "Custom designs & large-volume orders | KIDAMI",
    description:
      "KIDAMI wholesale, custom gift sets and bulk orders for retailers, schools and events.",
    url: `${SITE}/wholesale`,
    body: simpleBody("Custom designs &amp; large-volume orders", [
      "Need branded gift sets, retailer packs, or a large quantity for events and schools? Email support@kidami-ent.com with quantity, timeline and destination market.",
    ]),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Wholesale", url: `${SITE}/wholesale` },
      ]),
    ],
  },
  video: {
    title: "Watch KIDAMI in motion | Brand Video",
    description: "KIDAMI brand film — die-cast cars and magnetic board games in real play.",
    url: `${SITE}/video`,
    body: simpleBody("Watch KIDAMI in motion", [
      "A dedicated page for our brand film. <a href=\"/products\">Shop products</a> or return <a href=\"/\">home</a>.",
    ]),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Brand Video", url: `${SITE}/video` },
      ]),
    ],
  },
};

for (const [route, spec] of Object.entries(pages)) {
  writePage(route, spec);
}

for (const p of products) {
  writePage(`products/${p.slug}`, {
    title: `${p.name} | KIDAMI`,
    description: `${p.tagline} Ages ${p.age}. ASTM F963 & CPC certified. On Amazon and Walmart.`,
    url: `${SITE}/products/${p.slug}`,
    body: productBody(p),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "Products", url: `${SITE}/products` },
        { name: p.name, url: `${SITE}/products/${p.slug}` },
      ]),
      productLd(p),
    ],
  });
}

for (const a of articles) {
  writePage(`learn/${a.slug}`, {
    title: `${a.title} | KIDAMI`,
    description: a.excerpt,
    url: `${SITE}/learn/${a.slug}`,
    body: articleBody(a),
    jsonLd: [
      crumbs([
        { name: "Home", url: `${SITE}/` },
        { name: "STEM & Learning", url: `${SITE}/learn` },
        { name: a.title, url: `${SITE}/learn/${a.slug}` },
      ]),
      articleLd(a),
    ],
  });
}
