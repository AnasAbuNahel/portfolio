import { ArrowUpRight, Play, Search } from "lucide-react";
import { useMemo, useState, type ReactElement } from "react";
import { demoLink, PROJECTS, REPO_TEXT, type Copy, type Lang } from "../content";
import data from "../repos.json";

interface Repo { name: string; language: string | null; description: string | null; homepage: string | null; pushed: string }
export const REPOS = data as Repo[];
const FIRST = 6;

const describe = (r: Repo, lang: Lang): string =>
  REPO_TEXT[r.name]?.[lang] ?? PROJECTS.find((p) => p.repo === r.name)?.kind[lang] ?? r.description ?? "";
const searchable = (r: Repo): string => {
  const p = PROJECTS.find((x) => x.repo === r.name);
  return [r.name, r.language, describe(r, "ar"), describe(r, "en"), p?.summary.ar, p?.summary.en, p?.stack.join(" ")].join(" ").toLowerCase();
};
const month = (iso: string, lang: Lang): string =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn-ca-gregory" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

/** Every public repository, searchable. The list is refreshed from GitHub on each deploy (scripts/repos.mjs). */
export function Repos({ lang, t, github }: { lang: Lang; t: Copy; github: string }): ReactElement {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [all, setAll] = useState(false);
  const languages = useMemo(() => [...new Set(REPOS.flatMap((r) => r.language ?? []))].sort(), []);
  const q = query.trim().toLowerCase();
  const found = REPOS.filter((r) => (!language || r.language === language) && (!q || searchable(r).includes(q)));
  const list = all || q || language ? found : found.slice(0, FIRST);

  return (
    <section id="github" className="wrap py-20">
      <h2 className="title">{t.githubTitle}</h2>
      <p className="copy mt-3 max-w-2xl text-lg text-muted">{t.githubText}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <label className="relative w-full sm:w-72">
          <span className="sr-only">{t.githubSearch}</span>
          <Search className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.githubSearch}
            className="min-h-11 w-full rounded-full border-2 border-line bg-surface pe-4 ps-11 placeholder:text-muted" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.githubAll}>
          {["", ...languages].map((l) => <button key={l} type="button" className="chip" aria-pressed={language === l} onClick={() => setLanguage(l)}>{l || t.githubAll}</button>)}
        </div>
      </div>

      <ul className="mt-6 divide-y-2 divide-line border-y-2 border-line" aria-live="polite">
        {list.map((r) => {
          const demo = PROJECTS.find((p) => p.repo === r.name)?.id;
          return (
          <li key={r.name} className="items-center gap-3 md:flex">
            <a href={`${github}/${r.name}`} target="_blank" rel="noreferrer" className="group grid flex-1 gap-x-6 py-4 transition hover:bg-surface-2 sm:px-3 md:grid-cols-[14rem_1fr_auto] md:items-center">
              <span className="flex items-center gap-1.5 text-lg font-bold group-hover:text-accent"><bdi className="break-all">{r.name}</bdi><ArrowUpRight className="size-4 shrink-0 text-muted rtl:-scale-x-100" aria-hidden /></span>
              <span className="text-muted">{describe(r, lang)}</span>
              <span className="text-[0.95rem] text-muted md:w-40 md:text-end">{r.language && <span className="block font-medium text-fg">{r.language}</span>}{t.githubUpdated} {month(r.pushed, lang)}</span>
            </a>
            <span className="shrink-0 max-md:mb-4 md:w-36">
              {demo && <a href={demoLink(demo)} target="_blank" rel="noreferrer" className="btn-line"><Play className="size-4 rtl:-scale-x-100" aria-hidden /> {t.githubTry}<span className="sr-only">: {r.name}</span></a>}
            </span>
          </li>
          );
        })}
        {list.length === 0 && <li className="py-8 text-muted">{t.githubNone}</li>}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        {list.length < found.length && <button type="button" className="btn-sea" onClick={() => setAll(true)}>{t.githubMore(found.length)}</button>}
        <a className="btn-line" href={github} target="_blank" rel="noreferrer">{t.githubProfile}</a>
      </div>
    </section>
  );
}
