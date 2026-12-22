import { ArrowRight, Download, ImagePlus, Moon, Smartphone, Monitor } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type ReactElement } from "react";
import { PROJECTS, type Lang } from "../content";
import { PALETTES, photoUrl, problems, PROFILE, type Palette, type PreviewMessage, type Problem, type Profile, type Text } from "../profile";
import { Both, Line, List, MoveButtons } from "./fields";
import { toBase64 } from "./github";
import { PhotoCrop } from "./PhotoCrop";
import { PublishDialog } from "./PublishDialog";

const DRAFT_KEY = "portfolio-draft";
const MB = 1024 * 1024;
const MAX_PHOTO_MB = 20;
const MAX_CV_MB = 5;
const DESKTOP_W = 1280; // the preview is drawn at this width and scaled to fit
const WIDE = 1024;
const PDF_MARK = "%PDF-";

const TABS = [["look", "الصورة والألوان"], ["main", "المعلومات الأساسية"], ["contact", "التواصل والسيرة"], ["about", "من أنا والخبرات"], ["services", "الخدمات"], ["skills", "المهارات"], ["projects", "المشاريع"]] as const;
type Tab = (typeof TABS)[number][0];
const TAB_OF: Record<string, Tab> = {
  photo: "look", palette: "look", name: "main", title: "main", location: "main", available: "main", headline: "main", intro: "main",
  contact: "contact", about: "about", timeline: "about", services: "services", skills: "skills", languages: "skills", projects: "projects",
};
const PALETTE_NAMES: Record<Palette, string> = { olive: "زيتوني وبرتقالي", sea: "بحري وذهبي", plum: "توتي ومرجاني", slate: "كحلي وسماوي" };

interface Draft { profile: Profile; photo: string } // photo: a new picture as a data URL, or ""
const text = (): Text => ({ ar: "", en: "" });

function savedDraft(): Draft | null {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null") as Draft | null;
    return d && d.profile.rev === PROFILE.rev ? d : null; // a draft of an older version of the site is not reused
  } catch {
    return null;
  }
}

export default function Editor(): ReactElement {
  const [base, setBase] = useState<Profile>(PROFILE);
  const [draft, setDraft] = useState<Draft>(() => savedDraft() ?? { profile: PROFILE, photo: "" });
  const [cv, setCv] = useState<{ name: string; data: string } | null>(null);
  const [tab, setTab] = useState<Tab>("look");
  const [lang, setLang] = useState<Lang>("ar");
  const [dark, setDark] = useState(false);
  const [phone, setPhone] = useState(false);
  const [showPreview, setShowPreview] = useState(false); // small screens show one side at a time
  const [picking, setPicking] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [checked, setChecked] = useState(false);
  const [stored, setStored] = useState(true);
  const [pane, setPane] = useState({ w: 0, h: 0 });
  const paneRef = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const { profile, photo } = draft;

  const set = <K extends keyof Profile>(k: K, v: Profile[K]): void => setDraft((d) => ({ ...d, profile: { ...d.profile, [k]: v } }));
  const changed = JSON.stringify(profile) !== JSON.stringify(base) || !!photo || !!cv;
  const issues = useMemo(() => problems(profile), [profile]);
  const find = (at: string): Problem | undefined => (checked ? issues.find((p) => p.at === at) : undefined);

  useEffect(() => {
    try {
      if (changed) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      else localStorage.removeItem(DRAFT_KEY);
      setStored(true);
    } catch {
      setStored(false);
    }
  }, [draft, changed]);

  const send = useCallback(() => {
    const message: PreviewMessage = { type: "portfolio-preview", profile: photo ? { ...profile, photo } : profile, lang, dark };
    frame.current?.contentWindow?.postMessage(message, location.origin);
  }, [profile, photo, lang, dark]);
  useEffect(() => {
    send();
    const ready = (e: MessageEvent): void => { if (e.origin === location.origin && e.data === "portfolio-preview-ready") send(); };
    window.addEventListener("message", ready);
    return () => window.removeEventListener("message", ready);
  }, [send]);

  useEffect(() => {
    if (!paneRef.current) return;
    const ro = new ResizeObserver(([e]) => setPane({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(paneRef.current);
    return () => ro.disconnect();
  }, []);
  const scale = !phone && window.innerWidth >= WIDE && pane.w > 0 ? Math.min(pane.w / DESKTOP_W, 1) : 1;
  const frameSize = scale < 1 ? { width: DESKTOP_W, height: pane.h / scale, transform: `scale(${scale})` } : { width: phone ? 390 : "100%", height: "100%" };

  const pickPhoto = (e: ChangeEvent<HTMLInputElement>): void => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (!f.type.startsWith("image/") || f.size > MAX_PHOTO_MB * MB) return setFileError(`اختر صورة بصيغة JPG أو PNG أو WebP، بحجم لا يزيد عن ${MAX_PHOTO_MB} ميغابايت.`);
    setFileError("");
    setPicking(f);
  };
  const pickCv = async (e: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    const bytes = new Uint8Array(await f.arrayBuffer());
    const isPdf = new TextDecoder().decode(bytes.slice(0, PDF_MARK.length)) === PDF_MARK;
    if (!isPdf || f.size > MAX_CV_MB * MB) return setFileError(`اختر ملف PDF بحجم لا يزيد عن ${MAX_CV_MB} ميغابايت.`);
    setFileError("");
    setCv({ name: f.name, data: toBase64(bytes) });
  };
  const start = (): void => {
    setChecked(true);
    if (issues.length > 0) { setTab(TAB_OF[issues[0].at.split(".")[0]]); setShowPreview(false); } else setPublishing(true);
  };
  const discard = (): void => {
    if (!window.confirm("هل تريد التراجع عن كل التعديلات غير المنشورة؟ لا يمكن استعادتها بعد ذلك.")) return;
    setDraft({ profile: base, photo: "" });
    setCv(null);
    setChecked(false);
  };
  const download = (): void => {
    const a = document.createElement("a");
    a.href = `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(profile, null, 2))}`;
    a.download = "profile.json";
    a.click();
  };
  const published = (p: Profile): void => {
    setBase(p);
    // The picture isn't on the live site yet, so keep showing the local copy until the page is reloaded.
    setDraft({ profile: p, photo: "" });
    setCv(null);
    setChecked(false);
  };
  const lastPhoto = useRef("");
  if (photo) lastPhoto.current = photo;
  const shownPhoto = photo || (profile.photo && profile.photo === PROFILE.photo ? photoUrl(profile.photo) : profile.photo && lastPhoto.current);

  const status = (): string => {
    if (checked && issues.length > 0) return `صحّح الحقول المعلّمة قبل النشر (${issues.length}).`;
    if (!changed) return "لا توجد تعديلات غير منشورة.";
    return stored ? "تعديلات غير منشورة، محفوظة في هذا المتصفح." : "تعديلات غير منشورة. لا يمكن حفظها في هذا المتصفح، فانشرها قبل إغلاق الصفحة.";
  };
  const upload = "btn-line cursor-pointer focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent";
  const viewBtn = "grid size-11 place-items-center rounded-full transition hover:bg-surface-2 aria-pressed:bg-accent-strong aria-pressed:text-white";

  return (
    <div className="flex h-dvh flex-col">
      <header className="on-panel flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2 bg-panel px-4 py-2 text-white">
        <a href={import.meta.env.BASE_URL} className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline"><ArrowRight className="size-4" aria-hidden /> الموقع</a>
        <h1 className="me-auto text-xl font-bold">لوحة التعديل</h1>
        <button type="button" className="min-h-11 rounded-full px-3 font-medium hover:bg-panel-2 lg:hidden" onClick={() => setShowPreview(!showPreview)}>{showPreview ? "التعديل" : "المعاينة"}</button>
        <button type="button" className="btn-sun disabled:opacity-50" disabled={!changed} onClick={start}>نشر التعديلات</button>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className={`min-h-0 w-full flex-col border-e-2 border-line lg:flex lg:w-[31rem] lg:shrink-0 ${showPreview ? "hidden" : "flex"}`}>
          <nav aria-label="أقسام التعديل" className="flex flex-wrap gap-1.5 border-b-2 border-line p-3">
            {TABS.map(([id, label]) => (
              <button key={id} type="button" className="chip" aria-pressed={tab === id} onClick={() => setTab(id)}>
                {label}{checked && issues.some((p) => TAB_OF[p.at.split(".")[0]] === id) && <span className="ms-2 size-2.5 rounded-full bg-[#d93a30]"><span className="sr-only">يحتاج إلى تصحيح</span></span>}
              </button>
            ))}
          </nav>
          <form onSubmit={(e) => e.preventDefault()} className="min-h-0 flex-1 space-y-8 overflow-y-auto p-5">
            {fileError && <p role="alert" className="font-medium text-[#b3261e]">{fileError}</p>}

            {tab === "look" && (
              <>
                <section className="space-y-3">
                  <h2 className="text-xl font-bold">الصورة الشخصية</h2>
                  {picking ? (
                    <PhotoCrop key={picking.name + picking.lastModified} file={picking} onCancel={() => setPicking(null)}
                      onError={() => { setPicking(null); setFileError("تعذّر فتح هذه الصورة. جرّب صورة أخرى بصيغة JPG أو PNG."); }}
                      onDone={(d) => { setDraft((x) => ({ ...x, photo: d })); setPicking(null); }} />
                  ) : (
                    <div className="flex items-center gap-5">
                      {shownPhoto && <img src={shownPhoto} alt="صورتك الحالية" className="h-36 w-30 rounded-2xl object-cover" />}
                      <div className="space-y-2">
                        <label className={upload}><ImagePlus className="size-4" aria-hidden /> {shownPhoto ? "تغيير الصورة" : "إضافة صورة"}<input type="file" accept="image/*" className="sr-only" onChange={pickPhoto} /></label>
                        {shownPhoto && <button type="button" className="block min-h-11 px-3 font-medium text-[#b3261e] hover:underline" onClick={() => setDraft((d) => ({ profile: { ...d.profile, photo: "" }, photo: "" }))}>حذف الصورة</button>}
                        {!shownPhoto && <p className="text-muted">اختر صورة واضحة لوجهك. سيظهر اسمك الأول مكانها حتى تضيفها.</p>}
                      </div>
                    </div>
                  )}
                </section>
                <fieldset>
                  <legend className="text-xl font-bold">ألوان الموقع</legend>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {PALETTES.map((p) => (
                      <label key={p} data-palette={p} className="cursor-pointer overflow-hidden rounded-2xl border-2 border-line bg-white text-[#14201b] has-checked:border-[#14201b] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                        <span className="flex h-16" aria-hidden><span className="w-2/5 bg-panel" /><span className="flex-1 bg-bg" /><span className="w-1/5 bg-pop" /></span>
                        <span className="flex items-center gap-2 px-3 py-2 font-medium"><input type="radio" name="palette" checked={profile.palette === p} onChange={() => set("palette", p)} className="size-4 accent-accent-strong" />{PALETTE_NAMES[p]}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            {tab === "main" && (
              <>
                <Both label="الاسم" at="name" value={profile.name} find={find} onChange={(v) => set("name", v)} />
                <Both label="المسمى المهني" at="title" value={profile.title} find={find} onChange={(v) => set("title", v)} />
                <Both label="الموقع الجغرافي" at="location" value={profile.location} find={find} onChange={(v) => set("location", v)} />
                <Both label="العنوان الرئيسي" at="headline" rows={2} value={profile.headline} find={find} onChange={(v) => set("headline", v)} />
                <Both label="المقدمة" at="intro" rows={5} value={profile.intro} find={find} onChange={(v) => set("intro", v)} />
                <Both label="حالة التوفر للعمل" at="available" rows={2} value={profile.available} find={find} onChange={(v) => set("available", v)} />
              </>
            )}

            {tab === "contact" && (
              <>
                <div className="space-y-4">
                  <Line label="رقم واتساب" type="tel" value={profile.contact.whatsapp} problem={find("contact.whatsapp")} hint="أرقام فقط مع مقدمة الدولة ودون علامة +، مثل 972566838121" onChange={(v) => set("contact", { ...profile.contact, whatsapp: v.replace(/[\s+()-]/g, "") })} />
                  <Line label="البريد الإلكتروني" type="email" value={profile.contact.email} problem={find("contact.email")} hint="هذا البريد يظهر لكل زوار الموقع." onChange={(v) => set("contact", { ...profile.contact, email: v.trim() })} />
                  <Line label="رابط لينكد إن" type="url" value={profile.contact.linkedin} problem={find("contact.linkedin")} hint="يبدأ بـ https://www.linkedin.com/in/" onChange={(v) => set("contact", { ...profile.contact, linkedin: v.trim() })} />
                  <Line label="رابط جيت هب" type="url" value={profile.contact.github} problem={find("contact.github")} hint="يبدأ بـ https://github.com/" onChange={(v) => set("contact", { ...profile.contact, github: v.trim() })} />
                </div>
                <section className="space-y-2">
                  <h2 className="text-lg font-bold">السيرة الذاتية (PDF)</h2>
                  <p className="text-muted">{cv ? `سيُنشر الملف: ${cv.name}` : "الملف الذي يحمّله الزوار من الموقع. تعديل بياناتك هنا لا يغيّر ما بداخله."}</p>
                  <label className={upload}>استبدال الملف<input type="file" accept="application/pdf" className="sr-only" onChange={pickCv} /></label>
                </section>
              </>
            )}

            {tab === "about" && (
              <>
                <section><h2 className="mb-3 text-xl font-bold">فقرات «من أنا»</h2>
                  <List items={profile.about} onChange={(v) => set("about", v)} blank={text} addLabel="إضافة فقرة" title={(x) => x.ar.slice(0, 40)}>
                    {(x, upd, i) => <Both label="النص" at={`about.${i}`} rows={5} value={x} find={find} onChange={upd} />}
                  </List>
                </section>
                <section><h2 className="mb-3 text-xl font-bold">الخبرة والتعليم</h2>
                  <List items={profile.timeline} onChange={(v) => set("timeline", v)} blank={() => ({ when: text(), what: text(), where: text() })} addLabel="إضافة خبرة أو شهادة" title={(x) => x.what.ar}>
                    {(x, upd, i) => (
                      <>
                        <Both label="الفترة" at={`timeline.${i}.when`} value={x.when} find={find} onChange={(when) => upd({ ...x, when })} />
                        <Both label="العمل أو الشهادة" at={`timeline.${i}.what`} value={x.what} find={find} onChange={(what) => upd({ ...x, what })} />
                        <Both label="الجهة والتفاصيل" at={`timeline.${i}.where`} rows={2} value={x.where} find={find} onChange={(where) => upd({ ...x, where })} />
                      </>
                    )}
                  </List>
                </section>
              </>
            )}

            {tab === "services" && (
              <List items={profile.services} onChange={(v) => set("services", v)} blank={() => ({ title: text(), text: text() })} addLabel="إضافة خدمة" title={(x) => x.title.ar}>
                {(x, upd, i) => (
                  <>
                    <Both label="اسم الخدمة" at={`services.${i}.title`} value={x.title} find={find} onChange={(title) => upd({ ...x, title })} />
                    <Both label="الوصف" at={`services.${i}.text`} rows={3} value={x.text} find={find} onChange={(v) => upd({ ...x, text: v })} />
                  </>
                )}
              </List>
            )}

            {tab === "skills" && (
              <>
                <List items={profile.skills} onChange={(v) => set("skills", v)} blank={() => ({ name: text(), items: text() })} addLabel="إضافة مجموعة مهارات" title={(x) => x.name.ar}>
                  {(x, upd, i) => (
                    <>
                      <Both label="اسم المجموعة" at={`skills.${i}.name`} value={x.name} find={find} onChange={(name) => upd({ ...x, name })} />
                      <Both label="المهارات، بينها فواصل" at={`skills.${i}.items`} rows={2} value={x.items} find={find} onChange={(items) => upd({ ...x, items })} />
                    </>
                  )}
                </List>
                <Both label="اللغات" at="languages" value={profile.languages} find={find} onChange={(v) => set("languages", v)} />
              </>
            )}

            {tab === "projects" && (
              <section>
                <h2 className="text-xl font-bold">المشاريع الرئيسية</h2>
                <p className="mt-1 text-muted">اختر ما يظهر في الموقع ورتّبه. المشروع الأول يظهر في الواجهة.</p>
                {find("projects") && <p role="alert" className="mt-2 font-medium text-[#b3261e]">أبقِ مشروعاً واحداً على الأقل.</p>}
                <ul className="mt-3 divide-y-2 divide-line">
                  {[...profile.projects, ...PROJECTS.map((p) => p.id).filter((id) => !profile.projects.includes(id))].map((id) => {
                    const p = PROJECTS.find((x) => x.id === id);
                    const i = profile.projects.indexOf(id);
                    if (!p) return null;
                    const move = (to: number): void => { const l = profile.projects.filter((x) => x !== id); l.splice(to, 0, id); set("projects", l); };
                    return (
                      <li key={id} className="flex items-center">
                        <label className="flex min-h-14 flex-1 cursor-pointer items-center gap-3">
                          <input type="checkbox" checked={i >= 0} onChange={(e) => set("projects", e.target.checked ? [...profile.projects, id] : profile.projects.filter((x) => x !== id))} className="size-5 accent-accent-strong" />
                          <span><span className="block font-bold leading-tight">{p.name}</span><span className="text-[0.95rem] text-muted">{p.kind.ar}</span></span>
                        </label>
                        {i >= 0 && <MoveButtons name={p.name} index={i} count={profile.projects.length} onMove={move} />}
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-muted">قائمة مستودعات جيت هب تتحدّث تلقائياً كل يوم.</p>
              </section>
            )}
          </form>
          <div className="flex flex-wrap items-center gap-x-3 border-t-2 border-line bg-surface px-4 py-2">
            <p className="me-auto text-[0.95rem]" role="status">{status()}</p>
            {changed && (
              <>
                <button type="button" onClick={download} className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline"><Download className="size-4" aria-hidden /> تنزيل نسخة</button>
                <button type="button" onClick={discard} className="min-h-11 font-medium text-[#b3261e] hover:underline">تراجع عن الكل</button>
              </>
            )}
          </div>
        </div>

        <div className={`min-h-0 min-w-0 flex-1 flex-col bg-surface-2 lg:flex ${showPreview ? "flex" : "hidden"}`}>
          <div className="flex items-center gap-1 px-4 py-2">
            <p className="me-auto font-bold">المعاينة</p>
            <button type="button" className="min-h-11 rounded-full px-4 font-medium hover:bg-line" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "عرض الإنجليزية" : "عرض العربية"}</button>
            <button type="button" className={viewBtn} aria-pressed={dark} aria-label="الوضع الليلي" title="الوضع الليلي" onClick={() => setDark(!dark)}><Moon className="size-5" aria-hidden /></button>
            <button type="button" className={`${viewBtn} max-lg:hidden`} aria-pressed={phone} aria-label="مقاس الجوال" title="مقاس الجوال" onClick={() => setPhone(!phone)}>{phone ? <Monitor className="size-5" aria-hidden /> : <Smartphone className="size-5" aria-hidden />}</button>
          </div>
          <div ref={paneRef} dir="ltr" className="relative min-h-0 flex-1 overflow-hidden">
            <iframe ref={frame} title="معاينة الموقع" src={`${import.meta.env.BASE_URL}?preview`} onLoad={send} style={frameSize} className={`block origin-top-left bg-bg ${phone ? "mx-auto rounded-3xl" : ""}`} />
          </div>
        </div>
      </div>

      <PublishDialog open={publishing} onClose={() => setPublishing(false)} onPublished={published} edits={{ profile, baseRev: base.rev, photo: photo ? photo.split(",")[1] : undefined, cv: cv?.data }} />
    </div>
  );
}
