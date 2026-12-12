import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link as RRLink, NavLink as RRNavLink, useLocation, type LinkProps, type NavLinkProps } from "react-router-dom";
import { en, type Dict } from "./en";
import type { LegalDict } from "./legal";

export type AppDict = Dict & { legal: LegalDict };

export const langCodes = ["en", "es", "pt", "fr", "ar", "de", "ja", "ru", "it", "ko"] as const;
export type LangCode = (typeof langCodes)[number];

export const langNames: Record<LangCode, string> = {
  en: "English",
  es: "Español",
  pt: "Português",
  fr: "Français",
  ar: "العربية",
  de: "Deutsch",
  ja: "日本語",
  ru: "Русский",
  it: "Italiano",
  ko: "한국어",
};

const emptyLegal: LegalDict = {
  updated: "",
  privacy: { eyebrow: "", title: "", seoTitle: "", seoDesc: "", sections: [] },
  terms: { eyebrow: "", title: "", seoTitle: "", seoDesc: "", sections: [] },
};

const packLoaders: Record<Exclude<LangCode, "en">, () => Promise<Dict>> = {
  es: () => import("./es").then((m) => m.es),
  pt: () => import("./pt").then((m) => m.pt),
  fr: () => import("./fr").then((m) => m.fr),
  ar: () => import("./ar").then((m) => m.ar),
  de: () => import("./de").then((m) => m.de),
  ja: () => import("./ja").then((m) => m.ja),
  ru: () => import("./ru").then((m) => m.ru),
  it: () => import("./it").then((m) => m.it),
  ko: () => import("./ko").then((m) => m.ko),
};

const LangContext = createContext<{ lang: LangCode; d: AppDict }>({
  lang: "en",
  d: { ...en, legal: emptyLegal },
});

/** Detect language from the first URL segment and expose the dictionary. */
export function LangProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const seg = location.pathname.split("/")[1] as LangCode;
  const lang: LangCode = (langCodes as readonly string[]).includes(seg) ? seg : "en";
  const [dict, setDict] = useState<Dict>(en);
  const [legal, setLegal] = useState<LegalDict>(emptyLegal);

  useEffect(() => {
    let cancel = false;
    const dictPromise = lang === "en" ? Promise.resolve(en) : packLoaders[lang]();
    const legalPromise = import("./legal").then((m) => m.legalByLang[lang] ?? m.legalByLang.en);
    void Promise.all([dictPromise, legalPromise]).then(([nextDict, nextLegal]) => {
      if (cancel) return;
      setDict(nextDict);
      setLegal(nextLegal);
    });
    return () => {
      cancel = true;
    };
  }, [lang]);

  const d: AppDict = { ...dict, legal };

  if (typeof document !== "undefined") {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return <LangContext.Provider value={{ lang, d }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Strip the language prefix from a pathname ("/es/products" -> "/products"). */
export function stripLang(pathname: string): string {
  const seg = pathname.split("/")[1];
  if ((langCodes as readonly string[]).includes(seg) && seg !== "en") {
    const rest = pathname.slice(seg.length + 1);
    return rest === "" ? "/" : rest;
  }
  return pathname;
}

/** Prefix a path with the current language (no prefix for English). */
export function withLang(path: string, lang: LangCode): string {
  if (lang === "en" || !path.startsWith("/")) return path;
  return `/${lang}${path === "/" ? "" : path}`;
}

/** Language-aware Link — keeps visitors inside their language. */
export function Link({ to, ...rest }: LinkProps) {
  const { lang } = useLang();
  const prefixed = typeof to === "string" ? withLang(to, lang) : to;
  return <RRLink to={prefixed} {...rest} />;
}

/** Language-aware NavLink. */
export function NavLink({ to, ...rest }: NavLinkProps) {
  const { lang } = useLang();
  const prefixed = typeof to === "string" ? withLang(to, lang) : to;
  return <RRNavLink to={prefixed} {...rest} />;
}
