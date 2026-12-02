import { Languages, MessageCircle } from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";
import { Console } from "./components/Console";
import { About, Contact, Process, Services, Work } from "./components/Sections";
import { CONTACT, T, TOTAL_TESTS, type Lang } from "./content";

const LANG_KEY = "portfolio-lang";
const HIGHLIGHT_MS = 2600;

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "ar") return saved;
  } catch {
    /* storage unavailable (private mode): fall back to the browser language */
  }
  return navigator.language?.toLowerCase().startsWith("ar") ? "ar" : "en";
}

export default function App(): ReactElement {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [highlight, setHighlight] = useState<string | null>(null);
  const t = T[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, t.dir]);

  const showProject = (id: string): void => {
    document.getElementById(`project-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlight(id);
    window.setTimeout(() => setHighlight(null), HIGHLIGHT_MS);
  };

  const nav = Object.entries(t.nav) as [keyof typeof t.nav, string][];

  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        {t.nav.work}
      </a>
      <header className="sticky top-0 z-40 border-b border-ink/5 bg-mist/85 backdrop-blur-md">
        <div className="wrap flex h-16 items-center gap-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
              <rect width="32" height="32" rx="7" fill="#083A50" />
              <path d="M9 24 16 8l7 16M11.8 18h8.4" fill="none" stroke="#F2C14E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{lang === "ar" ? "أنس أبو نحل" : "Anas Abu Nahel"}</span>
          </a>
          <nav className="ms-auto hidden items-center gap-6 text-[15px] text-slate-ink md:flex" aria-label="Main">
            {nav.map(([key, label]) => (
              <a key={key} href={`#${key}`} className="hover:text-ink">{label}</a>
            ))}
          </nav>
          <button type="button" onClick={() => setLang(lang === "en" ? "ar" : "en")} className="ms-auto flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium hover:bg-ink/5 md:ms-0" aria-label="Switch language">
            <Languages className="size-4" aria-hidden /> {t.langSwitch}
          </button>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="btn-sea p-2.5 sm:hidden" aria-label={t.whatsapp}>
            <MessageCircle className="size-4" aria-hidden />
          </a>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="btn-sea hidden px-4 py-2 text-sm sm:inline-flex">
            <MessageCircle className="size-4" aria-hidden /> {t.whatsapp}
          </a>
        </div>
      </header>

      <main id="top">
        <section className="wrap grid grid-cols-1 items-center gap-12 pb-16 pt-14 lg:grid-cols-12 lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="min-w-0 lg:col-span-6">
            <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.1rem]">{t.heroTitle}</h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate-ink">{t.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn-sun">{t.heroPrimary}</a>
              <a href="#work" className="btn-line">{t.heroSecondary}</a>
            </div>
            <p className="mt-8 flex items-start gap-2.5 text-[15px] text-slate-ink">
              <span className="relative mt-1.5 flex size-2.5 shrink-0" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-olive/50" />
                <span className="relative inline-flex size-2.5 rounded-full bg-olive" />
              </span>
              {t.available}
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <Console lang={lang} t={t} onShow={showProject} />
          </div>
        </section>

        <div className="border-y border-ink/10 bg-white/60">
          <p className="wrap py-4 text-center text-[15px] text-slate-ink">{t.proof(TOTAL_TESTS)}</p>
        </div>

        <Work lang={lang} t={t} highlight={highlight} />
        <Services t={t} />
        <Process t={t} />
        <About t={t} />
        <Contact lang={lang} t={t} />
      </main>

      <footer className="bg-sea-deep pb-10 text-center text-sm text-white/50">
        <p className="wrap border-t border-white/10 pt-8">© {new Date().getFullYear()} · {t.footer}</p>
      </footer>
    </>
  );
}
