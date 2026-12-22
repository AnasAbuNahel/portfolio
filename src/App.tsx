import { useEffect, useMemo, useState, type ReactElement } from "react";
import { HeroPicker, HeroStack, Lightbox, Showroom } from "./components/Gallery";
import { Lab } from "./components/Lab";
import { Portrait, SideProfile, TopBar } from "./components/Profile";
import { Repos } from "./components/Repos";
import { About, Contact, Services } from "./components/Sections";
import { shownProjects, T, type Lang } from "./content";
import { useSection } from "./useSection";
import { PROFILE, type PreviewMessage, type Profile } from "./profile";

const LANG_KEY = "portfolio-lang";
const THEME_KEY = "portfolio-theme";
/** True when the editor shows this page in its preview frame. */
const PREVIEW = window.parent !== window && new URLSearchParams(location.search).has("preview");

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // storage blocked (private mode): fall back to device settings
  }
}

function write(key: string, value: string): void {
  if (PREVIEW) return;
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
  const [profile, setProfile] = useState<Profile>(PROFILE);
  const [lang, setLang] = useState<Lang>(initialLang);
  const [dark, setDark] = useState<boolean>(initialDark);
  const projects = useMemo(() => shownProjects(profile), [profile]);
  const [picked, setPicked] = useState<string>("");
  const activeId = projects.some((p) => p.id === picked) ? picked : projects[0].id;
  const [viewer, setViewer] = useState<{ id: string; i: number } | null>(null);
  const open = (id: string, i: number): void => setViewer({ id, i });
  const t = T[lang];
  const now = useSection(Object.keys(t.nav));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = `${profile.name[lang]} | ${profile.title[lang]}`;
    write(LANG_KEY, lang);
  }, [lang, t.dir, profile]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    write(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => { document.documentElement.dataset.palette = profile.palette; }, [profile.palette]);

  useEffect(() => {
    if (!PREVIEW) return;
    const receive = (e: MessageEvent<PreviewMessage>): void => {
      if (e.origin !== location.origin || e.source !== window.parent || e.data?.type !== "portfolio-preview") return;
      setProfile(e.data.profile);
      setLang(e.data.lang);
      setDark(e.data.dark);
    };
    window.addEventListener("message", receive);
    window.parent.postMessage("portfolio-preview-ready", location.origin);
    return () => window.removeEventListener("message", receive);
  }, []);

  const bar = { lang, t, profile, dark, now, onLang: () => setLang(lang === "en" ? "ar" : "en"), onDark: () => setDark(!dark) };
  const github = profile.contact.github.replace(/\/$/, "");

  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">{t.nav.work}</a>
      <SideProfile {...bar} />
      <TopBar {...bar} />

      <main className="lg:ps-72">
        <section id="top" className="wrap pb-16 pt-8 lg:pt-14">
          {profile.photo && <Portrait profile={profile} lang={lang} className="mb-6 aspect-[5/6] w-40 rounded-3xl lg:hidden" />}
          <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1.05fr_1fr]">
            <div className="min-w-0">
              <h1 className="text-[2.6rem] font-extrabold leading-[1.1] tracking-tight sm:text-6xl">{profile.headline[lang]}</h1>
              <p className="copy mt-5 max-w-[56ch] text-lg text-muted">{profile.intro[lang]}</p>
              <p className="mt-5 flex gap-3 font-semibold text-accent"><span className="mt-2 size-3 shrink-0 rounded-full bg-pop" aria-hidden />{profile.available[lang]}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact" className="btn-sun">{t.heroPrimary}</a>
                <a href="#work" className="btn-line">{t.heroSecondary}</a>
              </div>
            </div>
            <div className="min-w-0"><HeroStack lang={lang} t={t} activeId={activeId} onOpen={open} /></div>
          </div>
          <div className="mt-10"><HeroPicker lang={lang} t={t} projects={projects} activeId={activeId} onPick={setPicked} onOpen={open} /></div>
        </section>

        <div className="bg-surface"><Showroom lang={lang} t={t} projects={projects} github={github} activeId={activeId} onPick={setPicked} onOpen={open} /></div>
        <Lab lang={lang} t={t} />
        <div className="bg-surface"><Repos lang={lang} t={t} github={github} /></div>
        <Services lang={lang} t={t} profile={profile} />
        <About lang={lang} t={t} profile={profile} />
        <Contact lang={lang} t={t} profile={profile} />
        <footer className="on-panel border-s border-white/10 bg-panel pb-8 text-[0.95rem] text-white/80">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p>© {new Date().getFullYear()} {t.footer(profile.name[lang])}</p>
            <a href={`${import.meta.env.BASE_URL}edit/`} rel="nofollow" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">{t.edit}</a>
          </div>
        </footer>
      </main>
      <Lightbox lang={lang} t={t} open={viewer} onClose={() => setViewer(null)} />
    </>
  );
}
