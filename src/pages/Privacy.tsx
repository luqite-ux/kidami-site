import { useLang, withLang } from "../i18n/core";
import { useSeo } from "../lib/seo";
import { useReveal } from "../lib/reveal";

export function Privacy() {
  const { lang, d } = useLang();
  const page = d.legal.privacy;

  useSeo({
    title: page.seoTitle,
    description: page.seoDesc,
    path: withLang("/privacy", lang),
    robots: "index, follow",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.title,
      url: "https://kidami-ent.com/privacy",
      isPartOf: { "@type": "WebSite", name: "KIDAMI", url: "https://kidami-ent.com" },
    },
  });
  useReveal();

  return (
    <div className="bg-brand-sand pt-28 lg:pt-36">
      <div className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">{page.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-brand-navy sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-4 text-brand-navy/50">{d.legal.updated}</p>
        </div>

        <div className="mt-12 space-y-10 text-brand-navy/80">
          {page.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-bold text-brand-navy">{section.title}</h2>
              <p className="mt-3 leading-relaxed">{section.body}</p>
              {section.items && (
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
