import { Languages, MessageCircle, Moon, Sun } from "lucide-react";
import { useEffect, useState, type ReactElement } from "react";
import { HeroPicker, HeroStack, Lightbox, Showroom } from "./components/Gallery";
import { Lab } from "./components/Lab";
import { About, Contact, Earlier, Process, Services, Why } from "./components/Sections";
import { CONTACT, PROJECTS, T, TOTAL_TESTS, type Lang } from "./content";

const LANG_KEY = "portfolio-lang";
const THEME_KEY = "portfolio-theme";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // storage blocked (private mode): fall back to device settings
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

function initialLang(): Lang {
  const saved = read(LANG_KEY);
  if (saved === "en" || saved === "ar") return saved;
  return navigator.language?.toLowerCase().startsWith("ar") ? "ar" : "en";
}

function initialDark(): boolean {
  const saved = read(THEME_KEY);
  return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function App(): ReactElement {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [dark, setDark] = useState<boolean>(initialDark);
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [viewer, setViewer] = useState<{ id: string; i: number } | null>(null);
  const open = (id: string, i: number): void => setViewer({ id, i });
  const t = T[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    write(LANG_KEY, lang);
  }, [lang, t.dir]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    write(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  const nav = Object.entries(t.nav) as [keyof typeof t.nav, string][];
  const iconBtn = "grid size-10 place-items-center rounded-xl text-muted transition hover:bg-surface-2 hover:text-fg";

  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
        {t.nav.work}
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-xl">
        <div className="wrap flex h-16 items-center gap-2 sm:gap-4">
          <a href="#top" className="me-auto flex items-center gap-2.5 font-head font-semibold">
            <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
              <rect width="32" height="32" rx="8" fill="#083A50" />
              <path d="M9 24 16 8l7 16M11.8 18h8.4" fill="none" stroke="#F2C14E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="leading-tight">
              <span className="block">{lang === "ar" ? "أنس أبو نحل" : "Anas Abu Nahel"}</span>
              <span className="hidden text-xs font-normal text-muted sm:block">{lang === "ar" ? "مطوّر Full-Stack" : "Full-stack developer"}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-1 text-[15px] text-muted md:flex" aria-label="Main">
            {nav.map(([key, label]) => (
              <a key={key} href={`#${key}`} className="rounded-lg px-3 py-2 transition hover:bg-surface-2 hover:text-fg">{label}</a>
            ))}
          </nav>
          <button type="button" onClick={() => setDark(!dark)} className={iconBtn} aria-label={dark ? t.themeLight : t.themeDark} title={dark ? t.themeLight : t.themeDark}>
            {dark ? <Sun className="size-[18px]" aria-hidden /> : <Moon className="size-[18px]" aria-hidden />}
          </button>
          <button type="button" onClick={() => setLang(lang === "en" ? "ar" : "en")} className="flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-muted transition hover:bg-surface-2 hover:text-fg" aria-label="Switch language">
            <Languages className="size-4" aria-hidden /> {t.langSwitch}
          </button>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="btn-sea p-2.5 sm:hidden" aria-label={t.whatsapp}>
            <MessageCircle className="size-4" aria-hidden />
          </a>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="btn-sea hidden px-4 py-2.5 text-sm sm:inline-flex">
            <MessageCircle className="size-4" aria-hidden /> {t.whatsapp}
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55rem_28rem_at_85%_-5%,rgb(11_79_108/.14),transparent),radial-gradient(40rem_22rem_at_0%_100%,rgb(242_193_78/.12),transparent)] dark:bg-[radial-gradient(55rem_28rem_at_85%_-5%,rgb(108_195_230/.12),transparent),radial-gradient(40rem_22rem_at_0%_100%,rgb(242_193_78/.07),transparent)]" />
          <div className="wrap grid grid-cols-1 items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-16">
            <div className="min-w-0 lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted">
                <span className="relative flex size-2.5 shrink-0" aria-hidden>
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-olive/50" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-olive" />
                </span>
                {t.available}
              </p>
              <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4rem]">{t.heroTitle}</h1>
              <p className="copy mt-6 max-w-[54ch] text-lg leading-relaxed text-muted">{t.heroText}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn-sun">{t.heroPrimary}</a>
                <a href="#work" className="btn-line">{t.heroSecondary}</a>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6 lg:row-span-2">
              <HeroStack lang={lang} t={t} activeId={activeId} onOpen={open} />
            </div>
            <div className="min-w-0 lg:col-span-6 lg:-mt-10">
              <HeroPicker lang={lang} t={t} activeId={activeId} onPick={setActiveId} onOpen={open} />
            </div>
          </div>
        </section>

        <div className="border-y border-line bg-surface">
          <div className="wrap flex flex-col gap-6 py-7 md:flex-row md:items-center md:justify-between">
            <dl className="flex gap-10">
              {t.stats.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="mt-0.5 max-w-[11rem] text-sm leading-snug text-muted">{label}</dt>
                  <dd className="font-head text-3xl font-semibold text-fg">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="max-w-md text-[15px] text-muted">{t.proof(TOTAL_TESTS)}</p>
          </div>
        </div>

        <Showroom lang={lang} t={t} activeId={activeId} onPick={setActiveId} onOpen={open} />
        <Lab lang={lang} t={t} />
        <Earlier lang={lang} t={t} />
        <Why t={t} />
        <Services t={t} />
        <Process t={t} />
        <About t={t} />
        <Contact lang={lang} t={t} />
      </main>
      <Lightbox lang={lang} t={t} open={viewer} onClose={() => setViewer(null)} />

      <footer className="bg-sea-deep pb-10 text-center text-sm text-white/55 dark:bg-[#061019]">
        <p className="wrap border-t border-white/10 pt-8">© {new Date().getFullYear()} · {t.footer}</p>
      </footer>
    </>
  );
}
