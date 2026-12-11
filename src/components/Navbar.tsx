import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link, NavLink, useLang, langCodes, langNames, stripLang, withLang, type LangCode } from "../i18n/core";
import { Icon } from "./Icon";
import { AMAZON_STORE } from "../data/products";
import { StoreButtons } from "./StoreButtons";
import { christmasCopy, useChristmasSeason } from "../season/christmas";

function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { lang, d } = useLang();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const switchTo = (code: LangCode) => {
    setOpen(false);
    const base = stripLang(location.pathname);
    navigate(withLang(base, code) + location.search + location.hash);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Choose language"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-brand-navy/70 transition-colors hover:bg-brand-sky/60 hover:text-brand-navy"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" />
        </svg>
        {lang.toUpperCase()}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-2xl bg-white py-2 shadow-lift">
          {langCodes.map((code) => (
            <button
              key={code}
              onClick={() => switchTo(code)}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-bold transition-colors ${
                code === lang ? "bg-brand-sky text-brand-navy" : "text-brand-navy/60 hover:bg-brand-sky/50 hover:text-brand-navy"
              }`}
            >
              <span>{langNames[code]}</span>
              {code === lang && (
                <span className="text-[10px] font-extrabold uppercase text-brand-green">{d.nav.current}</span>
              )}
            </button>
          ))}
          <p className="border-t border-brand-navy/8 px-4 pt-2 text-[11px] leading-snug text-brand-navy/40">
            {d.nav.langNote}
          </p>
        </div>
      )}
    </div>
  );
}

function SantaHat() {
  return (
    <svg className="xmas-hat" viewBox="0 0 72 56" aria-hidden="true">
      <path d="M16 46c6-20 16-32 38-28l5 9C40 24 30 34 24 48" fill="#d0122d" />
      <ellipse cx="57" cy="20" rx="9" ry="8" fill="#fff" />
      <path d="M6 42h30a5 5 0 0 1 0 10H6a5 5 0 0 1 0-10z" fill="#fff" />
    </svg>
  );
}

function Holly() {
  return (
    <svg className="h-7 w-7 shrink-0" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 18c-4-1-6-6-4-9 3-1 7 1 8 5-3 1-3 3-4 4z" fill="#1d6b45" />
      <path d="M24 18c4-1 6-6 4-9-3-1-7 1-8 5 3 1 3 3 4 4z" fill="#145c38" />
      <path d="M16 20c-1-5-1-9 2-12 2 4 2 8 0 12-2 0-2 0-2 0z" fill="#1d6b45" />
      <circle cx="13" cy="20" r="2.2" fill="#d0122d" />
      <circle cx="17.5" cy="22" r="2.2" fill="#b10e26" />
      <circle cx="15" cy="17.2" r="1.7" fill="#e23b3b" />
    </svg>
  );
}

const BAUBLE_COLORS = ["red", "gold", "green", "gold", "red", "green", "gold", "red", "green", "gold", "red", "green", "gold", "red", "green", "gold"] as const;

function NavBaubles() {
  return (
    <div className="xmas-baubles" aria-hidden="true">
      <span className="xmas-bauble-cord" />
      {BAUBLE_COLORS.map((color, i) => (
        <span
          key={`${color}-${i}`}
          className={`xmas-bauble xmas-bauble-${color} ${i % 4 === 3 ? "xmas-bauble-star" : ""}`}
          style={{ left: `${((i + 0.5) / BAUBLE_COLORS.length) * 100}%`, animationDelay: `${(i % 5) * 0.35}s` }}
        />
      ))}
    </div>
  );
}

function SearchBox({ className = "", onDone }: { className?: string; onDone?: () => void }) {
  const { lang, d } = useLang();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const query = q.trim();
    const faqHit = /faq|return|age|size|material|certificat|售后|材质|尺寸|年龄/i.test(query);
    if (faqHit) {
      navigate(withLang(query ? `/faq?q=${encodeURIComponent(query)}` : "/faq", lang));
    } else {
      navigate(withLang(query ? `/products?q=${encodeURIComponent(query)}` : "/products", lang));
    }
    setQ("");
    onDone?.();
  };

  return (
    <form onSubmit={submit} role="search" className={`flex items-center overflow-hidden rounded-full border border-brand-navy/12 bg-brand-sand focus-within:border-brand-blue ${className}`}>
      <Icon name="search" className="ms-3.5 h-4 w-4 shrink-0 text-brand-navy/40" />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={d.nav.searchPh}
        aria-label={d.nav.search}
        className="w-full bg-transparent px-2.5 py-2 text-sm font-bold text-brand-navy placeholder:text-brand-navy/35 focus:outline-none"
      />
    </form>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { lang, d } = useLang();
  const xmas = useChristmasSeason();
  const notices = xmas ? [christmasCopy(lang).ribbon, ...d.topBar.slice(1)] : d.topBar;

  const links = [
    { to: "/products", label: d.nav.products },
    { to: "/explore", label: d.nav.inspiration },
    { to: "/learn", label: d.nav.learn },
    { to: "/faq", label: d.nav.faq },
    { to: "/about", label: d.nav.about },
    { to: "/contact", label: d.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* announcement bar */}
      <div className={xmas ? "xmas-ribbon text-white" : "bg-brand-navy text-white"}>
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-x-6 gap-y-1 overflow-hidden px-4 text-[11px] font-bold uppercase tracking-wider sm:px-6 lg:px-8">
          {xmas && <span aria-hidden="true" className="text-sm text-[#ffe08a]">❄</span>}
          {notices.map((t, i) => (
            <span key={t} className={`flex items-center gap-1.5 ${i > 0 ? "hidden sm:flex" : ""}`}>
              <Icon name={(xmas ? ["gift", "check", "gift"] : ["shield", "check", "gift"])[i] ?? "check"} className="h-3 w-3 text-brand-yellow" />
              {t}
            </span>
          ))}
          {xmas && <span aria-hidden="true" className="hidden text-sm text-[#ffe08a] sm:inline">🎁</span>}
        </div>
      </div>

      {/* main nav — always solid for visibility */}
      <div className={`relative bg-white transition-shadow duration-300 ${xmas ? "xmas-nav" : ""} ${scrolled || open ? "shadow-soft" : "shadow-xs"}`}>
        {xmas && <span className="xmas-nav-glow" aria-hidden="true" />}
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          <Link to="/" className="relative flex shrink-0 items-center gap-1.5" aria-label="KIDAMI home">
            {xmas && <SantaHat />}
            <img src="/logo.png" alt="KIDAMI logo" className="h-14 w-auto object-contain" />
            {xmas && <span className="hidden lg:block"><Holly /></span>}
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2.5 text-[15px] font-extrabold transition-colors ${
                    xmas
                      ? isActive
                        ? "bg-[#1d4a32] text-white"
                        : "text-brand-navy/80 hover:bg-[#fde8ea] hover:text-[#9f1239]"
                      : isActive
                        ? "bg-brand-navy text-white"
                        : "text-brand-navy/75 hover:bg-brand-sky hover:text-brand-navy"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SearchBox className={`hidden w-40 md:flex lg:w-56 ${xmas ? "border-[#e0b84a] bg-[#fff8ee]" : ""}`} />
            <div className="hidden sm:block">
              <LanguageMenu />
            </div>
            <div className="hidden w-64 xl:block">
              <StoreButtons content="nav" size="sm" />
            </div>
            <a
              href={AMAZON_STORE}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="hidden items-center gap-2 rounded-full bg-brand-orange px-4 py-2.5 text-sm font-extrabold text-white shadow-soft xl:hidden sm:inline-flex"
            >
              <Icon name="cart" className="h-4 w-4" />
              {d.nav.buy}
            </a>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-navy md:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {xmas && <NavBaubles />}
      </div>

      {open && (
        <nav className={`border-t px-4 py-4 md:hidden ${xmas ? "border-[#e8c56b] bg-[#fff6f0]" : "border-brand-navy/10 bg-white"}`} aria-label="Mobile navigation">
          <SearchBox className="mb-3" onDone={() => setOpen(false)} />
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className="block rounded-xl px-4 py-3 text-base font-bold text-brand-navy hover:bg-brand-sky"
            >
              {l.label}
            </NavLink>
          ))}
          <div className="mt-2 flex justify-center">
            <LanguageMenu />
          </div>
          <StoreButtons content="nav-mobile" className="mt-3" />
        </nav>
      )}
    </header>
  );
}
