import { Link, useLang, withLang } from "../i18n/core";
import { products as staticProducts, audiences, amazonCta, WALMART_STORE, articles } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { StoreButtons } from "../components/StoreButtons";
import { Icon, Stars } from "../components/Icon";
import { useSeo } from "../lib/seo";
import { useReveal } from "../lib/reveal";
import { useGiftPicks, useProducts } from "../hooks/useSupabaseData";
import { christmasCopy, useChristmasSeason } from "../season/christmas";

const beliefIcons = ["shield", "metal", "award"];

const carouselImgs = [
  "/images/carousel-kids-table.jpg",
  "/images/carousel-kids-pegs.jpg",
  "/images/carousel-mom-daughters.png",
];

export function Home() {
  const { lang, d } = useLang();
  const h = d.home;
  const xmas = useChristmasSeason();
  const xmasCopy = christmasCopy(lang);
  const { products: liveProducts } = useProducts();
  const giftPicks = useGiftPicks();

  useSeo({
    title:
      lang === "en"
        ? "Die Cast Metal Toy Cars & Magnetic Travel Board Games for Kids"
        : `${h.hero.titleA} ${h.hero.titleB} ${h.hero.titleC} ${h.hero.titleD}`.replace(/\s+/g, " "),
    description:
      lang === "en"
        ? "KIDAMI crafts die cast metal toy cars (ages 3+) — pull back cars with opening doors, 1:64 diecast gift sets — and magnetic travel board games (ages 6+). EN71, ASTM F963 & CPC certified. On Amazon & Walmart."
        : h.hero.subtitle,
    path: withLang("/", lang),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "KIDAMI",
        url: "https://kidami-ent.com/",
        description:
          "Official KIDAMI brand site — die cast metal toy cars (3+) and magnetic educational board games (6+), available on Amazon and Walmart.",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://kidami-ent.com/products?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "KIDAMI",
        alternateName: "KIDAMI Toys",
        url: "https://kidami-ent.com",
        logo: "https://kidami-ent.com/logo.png",
        slogan: "A Companion of Childhood, A Keeper of Memories",
        description:
          "KIDAMI crafts premium die cast metal toy cars and magnetic educational board games for kids. Founded in 2016, EN71, ASTM F963 & CPC certified.",
        foundingDate: "2016",
        sameAs: [
          "https://www.amazon.com/stores/KIDAMI/page/546B9750-2336-4B85-8F2F-2C57C2997542",
          WALMART_STORE,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Support",
          email: "support@kidami-ent.com",
          availableLanguage: ["English", "Spanish", "Portuguese", "French", "Arabic", "German", "Japanese", "Russian", "Italian", "Korean"],
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        additionalType: "https://schema.org/ToyStore",
        name: "KIDAMI",
        legalName: "KIDAMI",
        alternateName: "KIDAMI Toys",
        description:
          "KIDAMI is a children's toy brand founded in 2016, specializing in die-cast metal toy cars (ages 3+) and magnetic educational board games (ages 6+). ASTM F963, CPSIA, EN71 and CPC certified.",
        url: "https://kidami-ent.com",
        logo: "https://kidami-ent.com/logo.png",
        image: "https://kidami-ent.com/images/cars-collection.jpg",
        email: "support@kidami-ent.com",
        foundingDate: "2016",
        priceRange: "$$",
        paymentAccepted: "Credit Card, PayPal, Amazon Pay",
        currenciesAccepted: "USD",
        areaServed: { "@type": "Country", "name": "United States" },
        address: {
          "@type": "PostalAddress",
          addressCountry: "US",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Support",
          email: "support@kidami-ent.com",
          url: "https://kidami-ent.com/contact",
          availableLanguage: ["English", "Spanish", "Portuguese", "French", "Arabic", "German", "Japanese", "Russian", "Italian", "Korean"],
        },
        sameAs: [
          "https://www.amazon.com/stores/KIDAMI/page/546B9750-2336-4B85-8F2F-2C57C2997542",
          WALMART_STORE,
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "KIDAMI Products",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Die Cast Metal Toy Cars",
              description: "Pull back cars with opening doors for ages 3+",
              url: "https://kidami-ent.com/products?cat=cars",
            },
            {
              "@type": "Offer",
              name: "Magnetic Board Games",
              description: "Travel board games like Ludo and Snakes & Ladders for ages 6+",
              url: "https://kidami-ent.com/products?cat=games",
            },
          ],
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: d.faqPage.sections.flatMap((s) =>
          s.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          }))
        ),
      },
    ],
  });
  useReveal();

  const catalog = liveProducts.length > 0 ? liveProducts : staticProducts;
  const hot = catalog.slice(0, 4);
  const reviewPhotos = [
    "/images/reviews/city-heroes.jpg",
    "/images/reviews/diecast-cars.jpg",
    "/images/reviews/logic-game.jpg",
    "/images/reviews/gift-set.jpg",
  ];
  const displayReviews = d.reviews.map((r, i) => ({
    ...r,
    photo: reviewPhotos[i % reviewPhotos.length],
  }));
  const marqueeReviews = [...displayReviews, ...displayReviews];
  const avgRating =
    displayReviews.reduce((sum, r) => sum + r.stars, 0) / Math.max(displayReviews.length, 1);

  return (
    <>
      {/* ============ HERO ============ */}
      {xmas ? (
        <section className="bg-[#f6efe6] pt-[100px] sm:pt-28 lg:pt-[108px]">
          <div className="relative min-h-[460px] sm:min-h-[600px] lg:min-h-[min(760px,calc(100vh-108px))]">
            <img
              src="/images/christmas-hero.jpg"
              alt={xmasCopy.heroAlt}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[68%_72%] sm:object-[center_42%]"
            />
            <div className="absolute inset-x-0 top-[30%] z-10 flex justify-center px-4 sm:top-[16%] lg:top-[15%]">
              <div className="w-full max-w-3xl text-center">
                <h1 className="mx-auto max-w-[14em] font-display text-[1.45rem] font-extrabold leading-[1.15] tracking-tight text-brand-navy text-balance [text-shadow:0_1px_0_rgba(255,248,240,0.8)] sm:text-5xl lg:text-[3.15rem]">
                  {h.hero.line1}
                </h1>
                <p className="mx-auto mt-3 max-w-xl font-display text-base font-bold text-brand-navy sm:mt-4 sm:text-2xl">
                  {h.hero.line2}
                </p>
                <StoreButtons content="home-hero" size="lg" className="mx-auto mt-6 w-full max-w-md sm:mt-8" />
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-brand-navy pt-28 lg:pt-[104px]">
          <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
              <h1 className="font-display text-[1.85rem] font-extrabold leading-snug tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
                {h.hero.line1}
              </h1>
              <p className="mt-4 font-display text-xl font-bold text-brand-yellow sm:text-2xl">
                {h.hero.line2}
              </p>
              <p className="mt-3 text-lg font-bold text-white/90 sm:text-xl">{h.hero.line3}</p>
              <StoreButtons content="home-hero" className="mt-8 max-w-lg" />
            </div>
            <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-[560px]">
              <img
                src="/images/hero-play-table.png"
                alt={h.hero.imgAlt}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </section>
      )}

      {xmas ? (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="reveal mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-brand-navy sm:text-4xl text-balance">
              {h.brandIntro.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-navy/75">{xmasCopy.intro}</p>
            <ul className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-10">
              {xmasCopy.points.map((point) => (
                <li key={point} className="flex items-center gap-2 font-display text-base font-extrabold text-brand-navy sm:text-lg">
                  <Icon name="check" className="h-4 w-4 shrink-0 text-[#1d6b45]" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold tracking-wide text-brand-navy/45">“{h.belief.quote}”</p>
          </div>
        </section>
      ) : (
        <>
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="reveal mx-auto max-w-3xl text-center">
              <h2 className="font-display text-3xl font-extrabold text-brand-navy sm:text-4xl text-balance">
                {h.brandIntro.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-brand-navy/70">{h.brandIntro.p1}</p>
              <p className="mt-4 text-lg leading-relaxed text-brand-navy/70">{h.brandIntro.p2}</p>
              <p className="mt-5 font-display text-xl font-extrabold text-brand-navy">{h.brandIntro.p3}</p>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
            <p className="reveal mx-auto max-w-2xl text-center font-display text-3xl font-extrabold leading-snug text-brand-navy sm:text-4xl text-balance">
              “{h.belief.quote}”
            </p>
            <div className="reveal mt-12 grid gap-6 sm:grid-cols-3">
              {h.belief.cols.map((c, i) => (
                <div key={c.title} className="rounded-3xl bg-white p-7 text-center shadow-soft">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-cream">
                    <Icon name={beliefIcons[i]} className="h-6 w-6 text-brand-orange" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-brand-navy">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/60">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* ============ VIDEO (above reviews) ============ */}
      <section className="bg-brand-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">{h.video.eyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-brand-navy sm:text-5xl text-balance">
              {h.video.title}
            </h2>
            <p className="mt-4 text-brand-navy/60">{h.video.sub}</p>
          </div>
          <div className="reveal mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] bg-brand-ink shadow-lift">
            <video
              className="aspect-video w-full object-cover"
              controls
              playsInline
              preload="metadata"
              poster="/images/video-poster.jpg"
              aria-label={h.video.videoAlt}
            >
              <source src="/videos/brand.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="reveal mt-8 text-center">
            <Link
              to="/video"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-navy/15 px-6 py-3 font-display font-bold text-brand-navy transition-colors hover:border-brand-navy"
            >
              {h.video.pageCta}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FLOWING REVIEWS ============ */}
      <section className="overflow-hidden py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">{h.reviewsSec.eyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-brand-navy sm:text-5xl text-balance">
              {h.reviewsSec.title}
            </h2>
            <p className="mt-4 text-brand-navy/60">
              {h.reviewsSec.sub} · {avgRating.toFixed(1)} / 5
            </p>
          </div>
        </div>
        <div className="reveal mt-12">
          <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused]">
            {marqueeReviews.map((r, i) => (
              <figure
                key={`${r.name}-${i}`}
                className="flex w-[320px] shrink-0 flex-col overflow-hidden rounded-3xl border border-brand-navy/8 bg-white shadow-soft sm:w-[380px]"
              >
                <img src={r.photo} alt="" className="h-44 w-full bg-brand-cream object-contain p-3" loading="lazy" />
                <div className="flex flex-1 flex-col p-6">
                  <Stars rating={r.stars} />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-brand-navy/75 line-clamp-6">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-brand-navy/8 pt-4">
                    <p className="text-sm font-extrabold text-brand-navy">{r.name}</p>
                    <p className="mt-0.5 text-xs text-brand-navy/50">
                      {d.common.verified} · {r.product}
                    </p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <div className="flex flex-col">
      {/* ============ AUDIENCE ENTRANCES (4 cards) ============ */}
      <section className={`mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 ${xmas ? "order-2" : "order-1"}`}>
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">{h.audiences.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-brand-navy sm:text-5xl text-balance">
            {h.audiences.title}
          </h2>
          <p className="mt-4 text-brand-navy/60">{h.audiences.sub}</p>
        </div>
        <div className="reveal mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a, i) => {
            const card = h.audiences.cards[i];
            return (
              <a
                key={a.key}
                href={amazonCta(`audience-${a.key}`)}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group overflow-hidden rounded-3xl bg-white shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="overflow-hidden">
                  <img
                    src={a.img}
                    alt={card.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-extrabold text-brand-navy">{card.name}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-sm font-bold text-brand-navy/65">
                        <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-brand-green" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue">
                    {card.cta}
                    <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            );
          })}
          {giftPicks.map((pick) => (
            <a
              key={pick.id}
              href={pick.link_url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="group overflow-hidden rounded-3xl bg-white shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="overflow-hidden">
                <img
                  src={pick.image_url}
                  alt={pick.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-extrabold text-brand-navy">{pick.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {pick.points.filter(Boolean).map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-sm font-bold text-brand-navy/65">
                      <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-brand-green" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue">
                  {pick.cta}
                  <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ============ BESTSELLERS — store buttons only top-right ============ */}
      <section className={`bg-brand-cream py-16 lg:py-24 ${xmas ? "order-1" : "order-2"}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">{h.hot.eyebrow}</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold text-brand-navy sm:text-5xl text-balance">
                {h.hot.title}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <StoreButtons content="home-hot" size="sm" className="w-64" />
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-navy/15 px-6 py-3 font-display font-bold text-brand-navy transition-colors hover:border-brand-navy"
              >
                {d.common.viewAll}
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="reveal mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {hot.map((p, i) => (
              <div key={p.slug} className={`reveal-delay-${i + 1}`}>
                <ProductCard product={p} hideBuy />
              </div>
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* ============ STEM ARTICLES (homepage links to article URLs) ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-green">{d.learn.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-brand-navy sm:text-4xl text-balance">
            {d.learn.title}
          </h2>
          <p className="mt-4 text-brand-navy/60">{d.learn.sub}</p>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {d.articles.map((a, i) => {
            const base = articles.find((b) => b.slug === a.slug);
            return (
              <Link
                key={a.slug}
                to={`/learn/${a.slug}`}
                className={`reveal reveal-delay-${i + 1} group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-lift`}
              >
                <img
                  src={base?.image ?? "/images/cars-open-doors.jpg"}
                  alt={a.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold text-brand-green">{a.category}</span>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-brand-navy">{a.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-navy/60">{a.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand-blue">
                    {d.learn.readGuide}
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============ OUR STORY strip ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-white shadow-lift lg:grid-cols-2">
          <img
            src="/images/scene-car-trunk.jpg"
            alt={d.about.imgAlt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="p-8 sm:p-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">{h.story.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl text-balance">
              {d.about.title}
            </h2>
            <p className="mt-5 leading-relaxed text-brand-navy/65">{d.about.text}</p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-3.5 font-display font-bold text-white shadow-soft transition-transform hover:-translate-y-0.5"
            >
              {h.story.cta}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ BOTTOM CAROUSEL ============ */}
      <section className="overflow-hidden bg-brand-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="reveal text-center text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
            {h.gallery.eyebrow}
          </p>
          <h2 className="reveal mt-3 text-center font-display text-3xl font-extrabold text-brand-navy sm:text-4xl">
            {h.gallery.title}
          </h2>
        </div>
        <div className="reveal mt-10">
          <div className="flex w-max gap-5 animate-marquee-reverse hover:[animation-play-state:paused]">
            {[...carouselImgs, ...carouselImgs, ...carouselImgs].map((src, i) => (
              <img
                key={`${src}-${i}`}
                src={src}
                alt=""
                loading="lazy"
                className="h-56 w-[320px] shrink-0 rounded-3xl object-cover shadow-soft sm:h-72 sm:w-[420px]"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
