import { Check, Download, Gauge, Github, Linkedin, Mail, MessageCircle, MessagesSquare, ShieldCheck, TestTubes, type LucideIcon } from "lucide-react";
import { useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import { CONTACT, EARLIER, PROJECTS, whatsappLink, type Copy, type Lang } from "../content";

const EVERY_OTHER = 2; // alternate the image side on every other project row
const isOdd = (n: number): boolean => n % EVERY_OTHER === 1;
const WHY_ICONS: LucideIcon[] = [ShieldCheck, TestTubes, Gauge, MessagesSquare];

function SectionHead({ title, text }: { title: string; text?: string }): ReactElement {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-[2.5rem] sm:leading-[1.12]">{title}</h2>
      {text && <p className="copy mt-4 text-lg text-muted">{text}</p>}
    </div>
  );
}

export function Work({ lang, t, highlight }: { lang: Lang; t: Copy; highlight: string | null }): ReactElement {
  return (
    <section id="work" className="wrap py-24">
      <SectionHead title={t.workTitle} text={t.workText} />
      <div className="mt-16 space-y-24">
        {PROJECTS.map((p, i) => (
          <article key={p.id} id={`project-${p.id}`} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <a
              href={`${CONTACT.github}/${p.repo}`}
              target="_blank"
              rel="noreferrer"
              className={`group block overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-[var(--shadow)] lg:col-span-7 ${isOdd(i) ? "lg:order-2" : ""} ${highlight === p.id ? "found" : ""}`}
              aria-label={`${p.name}: ${t.viewCode}`}
            >
              <img src={`${import.meta.env.BASE_URL}${p.image}`} alt={`${p.name}: ${p.kind.en}`} loading="lazy" width={1200} height={750} className="block w-full rounded-xl transition duration-500 group-hover:scale-[1.012]" />
            </a>
            <div className="min-w-0 lg:col-span-5">
              <p className="text-sm font-semibold text-olive">{p.kind[lang]}</p>
              <h3 className="mt-1 text-3xl font-semibold tracking-tight">{p.name}</h3>
              <p className="copy mt-4 leading-relaxed text-muted">{p.summary[lang]}</p>
              <ul className="mt-5 space-y-2.5">
                {p.highlights[lang].map((h) => (
                  <li key={h} className="flex gap-2.5 text-[15px]">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {p.stack.map((s) => (
                  <li key={s} dir="ltr" className="rounded-md bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted">{s}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a className="btn-sea" href={`${CONTACT.github}/${p.repo}`} target="_blank" rel="noreferrer">
                  <Github className="size-4" aria-hidden /> {t.viewCode}
                </a>
                <span className="text-sm text-muted">{t.testsLabel(p.tests)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-24 border-t border-line pt-10">
        <h3 className="text-xl font-semibold">{t.earlierTitle}</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {EARLIER.map((e) => (
            <a key={e.repo} href={`${CONTACT.github}/${e.repo}`} target="_blank" rel="noreferrer" className="card group p-5 transition hover:border-accent">
              <p className="font-semibold group-hover:text-accent">{e.name}</p>
              <p className="copy mt-1 text-[15px] text-muted">{e.text[lang]}</p>
              <p className="mt-2 text-sm text-muted" dir="ltr">{e.stack}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Why({ t }: { t: Copy }): ReactElement {
  return (
    <section className="bg-surface py-24">
      <div className="wrap">
        <SectionHead title={t.whyTitle} />
        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {t.why.map(([title, text], i) => {
            const Icon = WHY_ICONS[i] ?? ShieldCheck;
            return (
              <div key={title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><Icon className="size-6" aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="copy mt-1.5 leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Services({ t }: { t: Copy }): ReactElement {
  return (
    <section id="services" className="wrap py-24">
      <SectionHead title={t.servicesTitle} />
      <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.map(([title, text]) => (
          <div key={title} className="border-t-2 border-sun pt-5">
            <dt className="text-lg font-semibold">{title}</dt>
            <dd className="copy mt-2 leading-relaxed text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Process({ t }: { t: Copy }): ReactElement {
  return (
    <section id="process" className="bg-surface py-24">
      <div className="wrap">
        <SectionHead title={t.processTitle} />
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {t.process.map(([title, text], i) => (
            <li key={title}>
              <span className="grid size-10 place-items-center rounded-full bg-accent-strong font-head text-sm font-semibold text-white" aria-hidden>{i + 1}</span>
              <p className="mt-4 text-lg font-semibold">{title}</p>
              <p className="copy mt-1.5 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About({ t }: { t: Copy }): ReactElement {
  return (
    <section id="about" className="wrap py-24">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <SectionHead title={t.aboutTitle} />
          <div className="copy mt-6 max-w-[62ch] space-y-4 text-[17px] leading-[1.75] text-muted">
            {t.about.map((para) => <p key={para}>{para}</p>)}
          </div>
          <h3 className="mt-12 text-lg font-semibold">{t.timelineTitle}</h3>
          <ol className="mt-5 border-s-2 border-line">
            {t.timeline.map(([when, what, where]) => (
              <li key={what} className="relative ps-6 pb-7 last:pb-0">
                <span className="absolute -start-[7px] top-1.5 size-3 rounded-full border-2 border-bg bg-accent" aria-hidden />
                <p className="text-sm font-semibold text-olive">{when}</p>
                <p className="mt-0.5 font-semibold">{what}</p>
                <p className="copy text-[15px] text-muted">{where}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 lg:col-span-5">
          <div className="card p-6">
            <h3 className="text-lg font-semibold">{t.skillsTitle}</h3>
            <dl className="mt-3 divide-y divide-line">
              {t.skills.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 text-[15px]">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[15px] text-muted">{t.languages}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }): ReactElement {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

const FIELD = "w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-[15px] text-fg outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/15";

export function Contact({ lang, t }: { lang: Lang; t: Copy }): ReactElement {
  const [form, setForm] = useState({ name: "", need: "", budget: "", details: "" });
  const submit = (e: FormEvent): void => {
    e.preventDefault();
    window.open(whatsappLink(lang, form), "_blank", "noopener,noreferrer");
  };
  const direct = [
    { href: `https://wa.me/${CONTACT.whatsapp}`, icon: MessageCircle, label: CONTACT.whatsappDisplay },
    { href: `mailto:${CONTACT.email}`, icon: Mail, label: CONTACT.email },
    { href: CONTACT.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: CONTACT.github, icon: Github, label: "github.com/AnasAbuNahel" },
  ];

  return (
    <section id="contact" className="bg-sea-deep py-24 text-white dark:bg-[#0a1b26]">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">{t.contactTitle}</h2>
          <p className="copy mt-4 text-lg text-white/75">{t.contactText}</p>
          <p className="mt-10 text-sm text-white/60">{t.orReach}</p>
          <ul className="mt-3 space-y-3">
            {direct.map(({ href, icon: Icon, label }) => (
              <li key={href}>
                <a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" className="inline-flex items-center gap-3 text-[17px] font-medium transition hover:text-sun">
                  <Icon className="size-5 text-sun" aria-hidden />
                  <span dir="ltr">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={CONTACT.cv} download className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-2.5 text-sm font-semibold transition hover:border-sun hover:text-sun">
            <Download className="size-4" aria-hidden /> {t.downloadCv}
          </a>
        </div>

        <form onSubmit={submit} className="min-w-0 rounded-2xl bg-surface p-6 text-fg shadow-2xl sm:p-8 lg:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t.formName}>
              <input className={FIELD} required maxLength={80} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Field>
            <Field label={t.formNeed}>
              <select className={FIELD} required value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })}>
                <option value="" disabled>{t.formNeedPlaceholder}</option>
                {t.formNeedOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label={t.formBudget}>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t.formBudget}>
                  {t.formBudgetOptions.map((o) => (
                    <button key={o} type="button" role="radio" aria-checked={form.budget === o} onClick={() => setForm({ ...form, budget: o })}
                      className={`rounded-full border px-3.5 py-1.5 text-sm transition ${form.budget === o ? "border-accent-strong bg-accent-strong text-white" : "border-line hover:border-accent"}`}>
                      {o}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label={t.formDetails}>
                <textarea className={`${FIELD} min-h-32`} maxLength={1000} placeholder={t.formDetailsPlaceholder} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} />
              </Field>
            </div>
          </div>
          <button type="submit" className="btn-sun mt-6 w-full sm:w-auto">
            <MessageCircle className="size-5" aria-hidden /> {t.formSend}
          </button>
          <p className="mt-3 text-sm text-muted">{t.formNote}</p>
        </form>
      </div>
    </section>
  );
}
