import { Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import { CV_URL, whatsappLink, type Copy, type Lang } from "../content";
import { phoneDisplay, type Profile } from "../profile";

interface Props { lang: Lang; t: Copy; profile: Profile }

export function Services({ lang, t, profile }: Props): ReactElement {
  return (
    <section id="services" className="bg-surface-2 py-20">
      <div className="wrap">
        <h2 className="title">{t.servicesTitle}</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {profile.services.map(({ title, text }, i) => (
            <div key={i}>
              <dt className="text-xl font-bold text-accent">{title[lang]}</dt>
              <dd className="copy mt-1 text-muted">{text[lang]}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid grid-cols-1 gap-12 xl:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold">{t.processTitle}</h3>
            <ol className="mt-6">
              {t.process.map(([title, text], i) => (
                <li key={title} className="relative flex gap-4 pb-6 last:pb-0 [&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:inset-y-0 [&:not(:last-child)]:before:start-[1.2rem] [&:not(:last-child)]:before:w-0.5 [&:not(:last-child)]:before:bg-accent-strong">
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-accent-strong font-bold text-white" aria-hidden>{i + 1}</span>
                  <div><p className="pt-1 text-lg font-bold">{title}</p><p className="copy text-muted">{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-bold">{t.whyTitle}</h3>
            <dl className="mt-6 space-y-5">
              {t.why.map(([title, text]) => <div key={title}><dt className="text-lg font-bold">{title}</dt><dd className="copy text-muted">{text}</dd></div>)}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About({ lang, t, profile }: Props): ReactElement {
  return (
    <section id="about" className="wrap py-20">
      <h2 className="title">{t.aboutTitle}</h2>
      <div className="copy mt-5 max-w-[68ch] space-y-4 text-lg text-muted">
        {profile.about.map((para, i) => <p key={i}>{para[lang]}</p>)}
      </div>
      <div className="mt-12 grid grid-cols-1 gap-12 xl:grid-cols-2">
        <div className="min-w-0">
          <h3 className="text-2xl font-bold">{t.timelineTitle}</h3>
          <ol className="mt-5 space-y-6">
            {profile.timeline.map(({ when, what, where }, i) => (
              <li key={i} className="grid gap-x-5 sm:grid-cols-[7.5rem_1fr]">
                <p className="font-bold text-accent">{when[lang]}</p>
                <div><p className="font-bold">{what[lang]}</p><p className="copy text-muted">{where[lang]}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0">
          <h3 className="text-2xl font-bold">{t.skillsTitle}</h3>
          <dl className="mt-5 space-y-5">
            {profile.skills.map(({ name, items }, i) => (
              <div key={i}>
                <dt className="font-bold">{name[lang]}</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {items[lang].split(/[,،]/).map((s) => s.trim()).filter(Boolean).map((s) => <span key={s} className="rounded-lg bg-surface-2 px-2.5 py-0.5 text-[0.95rem]"><bdi>{s}</bdi></span>)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-muted">{profile.languages[lang]}</p>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }): ReactElement {
  return (
    <label className="block">
      <span className="mb-1 block font-medium">{label}</span>
      {children}
    </label>
  );
}

const FIELD = "w-full min-h-12 rounded-xl border-2 border-line bg-bg px-3.5 py-2 text-base text-fg outline-none transition placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-accent/15";

export function Contact({ lang, t, profile }: Props): ReactElement {
  const { contact } = profile;
  const [form, setForm] = useState({ name: "", need: "", budget: "", details: "" });
  const submit = (e: FormEvent): void => {
    e.preventDefault();
    window.open(whatsappLink(lang, profile, form), "_blank", "noopener,noreferrer");
  };
  const direct = [
    { href: `https://wa.me/${contact.whatsapp}`, icon: MessageCircle, label: phoneDisplay(contact.whatsapp) },
    { href: `mailto:${contact.email}`, icon: Mail, label: contact.email },
    { href: contact.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: contact.github, icon: Github, label: contact.github.replace("https://", "") },
  ];

  return (
    <section id="contact" className="on-panel border-s border-white/10 bg-panel py-20 text-white">
      <div className="wrap grid grid-cols-1 gap-12 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-5">
          <h2 className="title">{t.contactTitle}</h2>
          <p className="copy mt-4 text-lg text-white/85">{t.contactText}</p>
          <p className="mt-10 text-white/80">{t.orReach}</p>
          <ul className="mt-1">
            {direct.map(({ href, icon: Icon, label }) => (
              <li key={href}>
                <a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" className="inline-flex min-h-11 items-center gap-3 text-lg font-medium transition hover:text-pop">
                  <Icon className="size-5 text-pop" aria-hidden />
                  <span dir="ltr">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={CV_URL} download className="mt-8 inline-flex items-center gap-2 min-h-11 rounded-full border-2 border-white/40 px-5 font-semibold transition hover:border-pop hover:text-pop">
            <Download className="size-4" aria-hidden /> {t.downloadCv}
          </a>
        </div>

        <form onSubmit={submit} className="min-w-0 rounded-[1.75rem] bg-surface p-6 text-fg sm:p-8 xl:col-span-7">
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
              <div>
                <p className="mb-1.5 font-medium">{t.formBudget}</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t.formBudget}>
                  {t.formBudgetOptions.map((o) => (
                    <button key={o} type="button" aria-pressed={form.budget === o} onClick={() => setForm({ ...form, budget: form.budget === o ? "" : o })}
                      className="chip">
                      {o}
                    </button>
                  ))}
                </div>
              </div>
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
          <p className="mt-3 text-[0.95rem] text-muted">{t.formNote}</p>
        </form>
      </div>
    </section>
  );
}
