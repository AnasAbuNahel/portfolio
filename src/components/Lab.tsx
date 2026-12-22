import { Github, Play } from "lucide-react";
import type { ReactElement } from "react";
import type { Copy, Lang } from "../content";
import { codeUrl, coverUrl, demoUrl, LAB, type LabItem } from "../lab";

const day = (iso: string, lang: Lang): string =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn-ca-gregory" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

function Entry({ item, lang, t, lead }: { item: LabItem; lang: Lang; t: Copy; lead: boolean }): ReactElement {
  return (
    <article className={lead ? "grid items-center gap-8 lg:grid-cols-12 lg:gap-12" : ""}>
      <a href={demoUrl(item, lang)} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden
        className={`block overflow-hidden rounded-2xl border border-line transition hover:border-accent ${lead ? "shadow-[var(--shadow)] lg:col-span-7" : ""}`}>
        <img src={coverUrl(item, lang)} alt="" width={1600} height={1000} loading="lazy" className="block h-auto w-full" />
      </a>
      <div className={lead ? "min-w-0 lg:col-span-5" : "mt-5"}>
        <p className="text-sm text-muted"><time dateTime={item.date}>{day(item.date, lang)}</time></p>
        <h3 className={`mt-1 font-semibold ${lead ? "text-3xl" : "text-xl"}`}>{item.name[lang]}</h3>
        <p className="mt-1 font-medium text-olive">{item.kind[lang]}</p>
        <p className="copy mt-3 leading-relaxed text-muted">{item.text[lang]}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={demoUrl(item, lang)} target="_blank" rel="noreferrer" className="btn-sea px-4 py-2.5"><Play className="size-4 rtl:-scale-x-100" aria-hidden /> {t.labTry}<span className="sr-only">: {item.name[lang]}</span></a>
          <a href={codeUrl(item)} target="_blank" rel="noreferrer" className="btn-line px-4 py-2.5"><Github className="size-4" aria-hidden /> {t.viewCode}<span className="sr-only">: {item.name[lang]}</span></a>
        </div>
        <p className="mt-3 text-sm text-muted">{t.testsLabel(item.tests)}</p>
      </div>
    </article>
  );
}

/** Small daily projects: the newest one large, the rest in a grid. */
export function Lab({ lang, t }: { lang: Lang; t: Copy }): ReactElement {
  const [newest, ...rest] = LAB;
  return (
    <section id="lab" className="wrap pb-10 pt-24">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-[2.5rem] sm:leading-[1.12]">{t.labTitle}</h2>
        <p className="copy mt-4 text-lg text-muted">{t.labText}</p>
      </div>
      <div className="mt-12"><Entry item={newest} lang={lang} t={t} lead /></div>
      {rest.length > 0 && (
        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((i) => <Entry key={i.slug} item={i} lang={lang} t={t} lead={false} />)}
        </div>
      )}
    </section>
  );
}
