import { Download, FolderGit2, Home, Languages, LayoutGrid, Mail, Menu, MessageCircle, Moon, Sun, Sprout, User, Wrench, X, type LucideIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
import { CV_URL, type Copy, type Lang } from "../content";
import { photoUrl, type Profile } from "../profile";

type Key = keyof Copy["nav"];
const ICONS: Record<Key, LucideIcon> = { top: Home, work: LayoutGrid, daily: Sprout, github: FolderGit2, services: Wrench, about: User, contact: Mail };

export interface BarProps { lang: Lang; t: Copy; profile: Profile; dark: boolean; onLang: () => void; onDark: () => void }

/** The owner's photo, or their first name until one is added. */
export function Portrait({ profile, lang, className = "", decorative = false }: { profile: Profile; lang: Lang; className?: string; decorative?: boolean }): ReactElement {
  if (profile.photo) return <img src={photoUrl(profile.photo)} alt={decorative ? "" : profile.name[lang]} className={`object-cover object-top ${className}`} />;
  return (
    <span className={`relative block overflow-hidden bg-pop text-ink [container-type:size] ${className}`} aria-hidden>
      <span className="absolute inset-0 grid place-items-center text-[42cqmin] font-extrabold leading-none">{profile.name[lang].split(" ")[0]}</span>
    </span>
  );
}

function Toggles({ t, dark, onLang, onDark }: BarProps): ReactElement {
  const btn = "inline-flex h-11 items-center gap-2 rounded-full px-3 font-medium transition hover:bg-panel-2";
  const label = dark ? t.themeLight : t.themeDark;
  return (
    <>
      <button type="button" onClick={onLang} className={btn} lang={t.dir === "rtl" ? "en" : "ar"}><Languages className="size-4" aria-hidden /> {t.langSwitch}</button>
      <button type="button" onClick={onDark} className={btn} aria-label={label} title={label}>{dark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}</button>
    </>
  );
}

function Nav({ t, now, onGo }: { t: Copy; now: string; onGo?: () => void }): ReactElement {
  return (
    <nav aria-label={t.menu}>
      <ul>
        {(Object.entries(t.nav) as [Key, string][]).map(([key, label]) => {
          const Icon = ICONS[key];
          return (
            <li key={key}>
              <a href={`#${key}`} onClick={onGo} aria-current={now === key ? "true" : undefined}
                className="flex min-h-10 items-center gap-3 rounded-xl px-3 font-medium text-white/85 transition hover:bg-panel-2 hover:text-white aria-[current]:bg-white aria-[current]:text-ink max-lg:min-h-12">
                <Icon className="size-[1.1rem] shrink-0" aria-hidden /> {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Wide screens: the profile stays beside the page. */
export function SideProfile(props: BarProps & { now: string }): ReactElement {
  const { lang, t, profile, now } = props;
  return (
    <aside className="on-panel fixed inset-y-0 start-0 z-30 hidden w-72 flex-col overflow-y-auto bg-panel p-5 text-white [scrollbar-width:thin] lg:flex">
      <Portrait profile={profile} lang={lang} className="h-[clamp(9rem,31vh,19rem)] w-full shrink-0 rounded-3xl" />
      <p className="mt-4 text-2xl font-bold leading-tight">{profile.name[lang]}</p>
      <p className="text-white/85">{profile.title[lang]}</p>
      <p className="text-white/85">{profile.location[lang]}</p>
      <div className="mb-5 mt-4"><Nav t={t} now={now} /></div>
      <div className="mt-auto">
        <a href={`https://wa.me/${profile.contact.whatsapp}`} target="_blank" rel="noreferrer" className="btn-sun w-full"><MessageCircle className="size-5" aria-hidden /> {t.whatsapp}</a>
        <div className="mt-2 flex items-center justify-between">
          <Toggles {...props} />
          <a href={CV_URL} download aria-label={t.downloadCv} title={t.downloadCv} className="grid size-11 place-items-center rounded-full transition hover:bg-panel-2"><Download className="size-5" aria-hidden /></a>
        </div>
      </div>
    </aside>
  );
}

/** Small screens: a bar with the name, and the sections behind a menu button. */
export function TopBar(props: BarProps & { now: string }): ReactElement {
  const { lang, t, profile, now } = props;
  const [open, setOpen] = useState(false);
  return (
    <header className="on-panel sticky top-0 z-40 bg-panel text-white lg:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="flex h-16 items-center gap-1 px-4">
        <a href="#top" className="me-auto flex min-w-0 items-center gap-2.5 font-bold">
          <Portrait decorative profile={profile} lang={lang} className="size-10 shrink-0 rounded-xl" />
          <span className="truncate leading-normal">{profile.name[lang]}</span>
        </a>
        <Toggles {...props} />
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="sections-menu" aria-label={t.menu} className="grid size-11 shrink-0 place-items-center rounded-full transition hover:bg-panel-2">
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>
      {open && <div id="sections-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/15 bg-panel p-4 shadow-2xl"><Nav t={t} now={now} onGo={() => setOpen(false)} /></div>}
    </header>
  );
}
