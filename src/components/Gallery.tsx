import { ChevronLeft, ChevronRight, Expand, Github, Images, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactElement } from "react";
import { CONTACT, PROJECTS, type Copy, type Group, type Lang, type Project } from "../content";
import { full, phoneOf, shotsOf, thumb, wideOf, type Shot } from "../shots";

const SWIPE_PX = 50;
const TILT_DEG = 5;
const CENTER = 0.5;
/** Pixel sizes of the generated images (see the screenshot build script). */
const SIZE = {
  wide: { w: 1600, h: 1000, thumbW: 480, sizes: "(min-width: 1024px) 640px, 92vw" },
  phone: { w: 600, h: 1200, thumbW: 240, sizes: "200px" },
} as const;

const reducedMotion = (): boolean => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const byId = (id: string): Project => PROJECTS.find((p) => p.id === id) ?? PROJECTS[0];

/* ---------- frames ---------- */

function BrowserFrame({ label, children, className = "" }: { label: string; children: ReactElement; className?: string }): ReactElement {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-[#0d2433] shadow-[0_40px_80px_-40px_rgb(0_0_0/.75)] ring-1 ring-white/10 ${className}`}>
      <div className="flex h-7 items-center gap-1.5 px-3" dir="ltr">
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="ms-3 truncate rounded bg-white/8 px-2 text-[10px] leading-4 text-white/55">{label}</span>
      </div>
      {children}
    </div>
  );
}

function PhoneFrame({ children, className = "", style }: { children: ReactElement; className?: string; style?: CSSProperties }): ReactElement {
  return (
    <div style={style} className={`rounded-[26px] bg-[#0d2433] p-[5px] shadow-[0_30px_60px_-24px_rgb(0_0_0/.8)] ring-1 ring-white/15 ${className}`}>
      <div className="overflow-hidden rounded-[21px]">{children}</div>
    </div>
  );
}

function Img({ shot, lang, large, eager }: { shot: Shot; lang: Lang; large?: boolean; eager?: boolean }): ReactElement {
  const size = SIZE[shot.phone ? "phone" : "wide"];
  const { w, h } = size;
  return (
    <img
      src={large ? full(shot) : thumb(shot)}
      srcSet={large ? undefined : `${thumb(shot)} ${size.thumbW}w, ${full(shot)} ${w}w`}
      sizes={large ? undefined : size.sizes}
      alt={shot.caption[lang]}
      width={w}
      height={h}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className="block h-auto w-full select-none"
    />
  );
}

/* ---------- hero ---------- */

export function HeroPicker({ lang, t, activeId, onPick, onOpen }: { lang: Lang; t: Copy; activeId: string; onPick: (id: string) => void; onOpen: (id: string, i: number) => void }): ReactElement {
  const p = byId(activeId);
  return (
    <div>
      <p className="font-semibold">{t.pickAsk}</p>
      <p className="text-sm text-muted">{t.pickHint}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t.pickAsk}>
        {PROJECTS.map((q) => {
          const on = q.id === p.id;
          return (
            <button key={q.id} type="button" role="radio" aria-checked={on} onClick={() => onPick(q.id)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${on ? "border-accent-strong bg-accent-strong text-white" : "border-line bg-surface hover:border-accent"}`}>
              {q.need[lang]}
            </button>
          );
        })}
      </div>
      <button type="button" onClick={() => onOpen(p.id, 0)} className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-accent underline-offset-4 hover:underline">
        <Images className="size-4" aria-hidden /> {t.openGallery}: <bdi>{p.name}</bdi> ({t.screens(shotsOf(p.id).length)})
      </button>
    </div>
  );
}

/** Three real screens of the chosen project, stacked; leans toward the pointer and opens the viewer on click. */
export function HeroStack({ lang, t, activeId, onOpen }: { lang: Lang; t: Copy; activeId: string; onOpen: (id: string, i: number) => void }): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const p = byId(activeId);
  const wide = wideOf(p.id);
  const phone = phoneOf(p.id);
  const all = shotsOf(p.id);

  const move = (e: PointerEvent<HTMLDivElement>): void => {
    if (e.pointerType !== "mouse" || reducedMotion() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - CENTER;
    const y = (e.clientY - r.top) / r.height - CENTER;
    ref.current.style.setProperty("--ry", `${x * TILT_DEG}deg`);
    ref.current.style.setProperty("--rx", `${-y * TILT_DEG}deg`);
  };
  const leave = (): void => {
    ref.current?.style.setProperty("--ry", "0deg");
    ref.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="stack relative mx-auto aspect-[16/12] w-full max-w-[600px] [perspective:1400px]">
      <div key={p.id} className="stack-tilt absolute inset-0">
        {wide[1] && (
          <button type="button" tabIndex={-1} aria-hidden onClick={() => onOpen(p.id, all.indexOf(wide[1]))}
            className="stack-back absolute end-0 top-0 w-[78%]">
            <BrowserFrame label={p.name}><Img shot={wide[1]} lang={lang} /></BrowserFrame>
          </button>
        )}
        {wide[0] && (
          <button type="button" onClick={() => onOpen(p.id, 0)} aria-label={`${p.name}: ${t.openGallery}`}
            className="stack-front group absolute bottom-[6%] start-0 w-[86%] cursor-zoom-in">
            <BrowserFrame label={p.name}><Img shot={wide[0]} lang={lang} eager /></BrowserFrame>
            <span className="absolute end-3 top-10 grid size-9 place-items-center rounded-full bg-black/55 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand className="size-4" aria-hidden />
            </span>
          </button>
        )}
        {phone && (
          <button type="button" tabIndex={-1} aria-hidden onClick={() => onOpen(p.id, all.indexOf(phone))}
            className="stack-phone absolute bottom-0 end-[4%] w-[24%]">
            <PhoneFrame><Img shot={phone} lang={lang} /></PhoneFrame>
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- showroom ---------- */

const GROUPS: ("all" | Group)[] = ["all", "gulf", "sales", "saas"];

export function Showroom({ lang, t, activeId, onPick, onOpen }: { lang: Lang; t: Copy; activeId: string; onPick: (id: string) => void; onOpen: (id: string, i: number) => void }): ReactElement {
  const [group, setGroup] = useState<"all" | Group>("all");
  const [index, setIndex] = useState(0);
  const list = PROJECTS.filter((p) => group === "all" || p.groups.includes(group));
  const p = byId(activeId);
  const all = shotsOf(p.id);
  const shot = all[Math.min(index, all.length - 1)];

  useEffect(() => setIndex(0), [activeId]);

  const filter = (g: "all" | Group): void => {
    setGroup(g);
    const next = PROJECTS.filter((q) => g === "all" || q.groups.includes(g));
    if (!next.some((q) => q.id === activeId)) onPick(next[0].id);
  };
  const step = (d: number): void => setIndex((i) => (i + d + all.length) % all.length);
  const Back = t.dir === "rtl" ? ChevronRight : ChevronLeft;
  const Fwd = t.dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <section id="work" className="room py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-[2.5rem] sm:leading-[1.12]">{t.workTitle}</h2>
            <p className="copy mt-4 text-lg text-white/70">{t.workText}</p>
          </div>
          <div className="flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-white/6 p-1 [scrollbar-width:none]" role="radiogroup" aria-label={t.workTitle}>
            {GROUPS.map((g) => (
              <button key={g} type="button" role="radio" aria-checked={group === g} onClick={() => filter(g)}
                className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-medium transition ${group === g ? "bg-sun text-[#13202b]" : "text-white/75 hover:bg-white/8 hover:text-white"}`}>
                {t.filters[g]}
              </button>
            ))}
          </div>
        </div>

        {/* project rail */}
        <div className="rail -mx-5 mt-10 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 [scrollbar-width:thin]">
          <div className="flex gap-3" role="tablist" aria-label={t.workTitle}>
            {list.map((q) => {
              const on = q.id === p.id;
              const cover = wideOf(q.id)[0];
              return (
                <button key={q.id} type="button" role="tab" aria-selected={on} aria-controls="showroom-stage" onClick={() => onPick(q.id)}
                  className={`group w-[12rem] shrink-0 rounded-2xl p-1.5 text-start transition ${on ? "bg-white/12 ring-2 ring-sun" : "bg-white/4 ring-1 ring-white/10 hover:bg-white/8"}`}>
                  {cover && <span className="block overflow-hidden rounded-xl"><Img shot={cover} lang={lang} /></span>}
                  <span className="block px-1.5 pb-1 pt-2.5 font-semibold leading-tight">{q.name}</span>
                  <span className="block px-1.5 pb-1 text-xs leading-snug text-white/60">{q.kind[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* stage */}
        <div id="showroom-stage" role="tabpanel" aria-label={p.name} className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="relative">
              <button type="button" onClick={() => onOpen(p.id, all.indexOf(shot))} className="group block w-full cursor-zoom-in" aria-label={`${t.enlarge}: ${shot.caption[lang]}`}>
                {shot.phone ? (
                  <div className="grid aspect-[16/10.4] place-items-center rounded-[14px] bg-white/4 ring-1 ring-white/10">
                    <PhoneFrame className="swap w-[30%]" key={shot.src}><Img shot={shot} lang={lang} large /></PhoneFrame>
                  </div>
                ) : (
                  <BrowserFrame label={p.name}><div key={shot.src} className="swap"><Img shot={shot} lang={lang} large /></div></BrowserFrame>
                )}
                <span className="absolute end-3 top-10 grid size-10 place-items-center rounded-full bg-black/55 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="size-4" aria-hidden />
                </span>
              </button>
              {all.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label={t.prev} className="arrow start-2 sm:-start-5"><Back className="size-5" aria-hidden /></button>
                  <button type="button" onClick={() => step(1)} aria-label={t.next} className="arrow end-2 sm:-end-5"><Fwd className="size-5" aria-hidden /></button>
                </>
              )}
            </div>
            <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[15px]" aria-live="polite">
              <span className="text-white/85">{shot.caption[lang]}</span>
              <span className="text-sm text-white/50">{t.shotOf(all.indexOf(shot) + 1, all.length)}</span>
            </p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
              {all.map((s, i) => (
                <button key={s.src} type="button" onClick={() => setIndex(i)} aria-label={s.caption[lang]} aria-current={s === shot}
                  className={`shrink-0 overflow-hidden rounded-lg transition ${s.phone ? "w-[2.6rem]" : "w-[6.5rem]"} ${s === shot ? "ring-2 ring-sun" : "opacity-55 ring-1 ring-white/10 hover:opacity-100"}`}>
                  <Img shot={s} lang={lang} />
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <p className="text-sm font-semibold text-sun">{p.kind[lang]}</p>
            <h3 className="mt-1 text-4xl font-semibold tracking-tight">{p.name}</h3>
            <p className="copy mt-4 leading-relaxed text-white/75">{p.summary[lang]}</p>
            <ul className="mt-6 space-y-3 border-s-2 border-sun/60 ps-4">
              {p.highlights[lang].map((h) => <li key={h} className="text-[15px] leading-relaxed text-white/90">{h}</li>)}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {p.stack.map((s) => <li key={s} dir="ltr" className="rounded-md bg-white/8 px-2 py-0.5 text-xs font-medium text-white/75">{s}</li>)}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a className="btn-sun" href={`${CONTACT.github}/${p.repo}`} target="_blank" rel="noreferrer">
                <Github className="size-4" aria-hidden /> {t.viewCode}
              </a>
              <button type="button" onClick={() => onOpen(p.id, 0)} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-[15px] font-semibold transition hover:border-sun hover:text-sun">
                <Images className="size-4" aria-hidden /> {t.openGallery}
              </button>
            </div>
            <p className="mt-4 text-sm text-white/55">{t.testsLabel(p.tests)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- full-screen viewer ---------- */

export function Lightbox({ lang, t, open, onClose }: { lang: Lang; t: Copy; open: { id: string; i: number } | null; onClose: () => void }): ReactElement {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const p = open ? byId(open.id) : null;
  const all = p ? shotsOf(p.id) : [];
  const shot = all[i];
  const rtl = t.dir === "rtl";

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open) {
      setI(open.i);
      if (!d.open) d.showModal();
    } else if (d.open) d.close();
  }, [open]);

  const step = useCallback((d: number) => setI((n) => (n + d + all.length) % all.length), [all.length]);

  const onKey = (e: React.KeyboardEvent): void => {
    if (e.key === "ArrowRight") step(rtl ? -1 : 1);
    if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
  };
  const down = (e: PointerEvent): void => { startX.current = e.clientX; };
  const up = (e: PointerEvent): void => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < SWIPE_PX) return;
    step((dx < 0) !== rtl ? 1 : -1); // swipe toward the reading direction's start = next
  };
  const Back = rtl ? ChevronRight : ChevronLeft;
  const Fwd = rtl ? ChevronLeft : ChevronRight;

  return (
    <dialog ref={ref} onClose={onClose} onKeyDown={onKey} aria-label={p ? `${p.name}: ${t.openGallery}` : t.openGallery}
      className="viewer m-0 h-dvh max-h-none w-screen max-w-none bg-[#04141d]/96 p-0 text-white backdrop:bg-black/70">
      {p && shot && (
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-4 px-4 py-3 sm:px-6">
            <div className="me-auto min-w-0">
              <p className="truncate font-semibold">{p.name}</p>
              <p className="text-sm text-white/55">{t.shotOf(i + 1, all.length)}</p>
            </div>
            <button type="button" autoFocus onClick={onClose} aria-label={t.close} className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20" onPointerDown={down} onPointerUp={up}>
            <img key={shot.src} src={full(shot)} alt={shot.caption[lang]} draggable={false}
              className={`swap max-h-full select-none rounded-xl object-contain shadow-2xl ${shot.phone ? "max-w-[min(360px,80vw)]" : "max-w-full"}`} />
            <button type="button" onClick={() => step(-1)} aria-label={t.prev} className="arrow start-3 sm:start-6"><Back className="size-5" aria-hidden /></button>
            <button type="button" onClick={() => step(1)} aria-label={t.next} className="arrow end-3 sm:end-6"><Fwd className="size-5" aria-hidden /></button>
          </div>
          <p className="px-4 pb-2 pt-4 text-center text-[15px] text-white/85" aria-live="polite">{shot.caption[lang]}</p>
          <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-5 pt-2">
            {all.map((s, n) => (
              <button key={s.src} type="button" onClick={() => setI(n)} aria-label={s.caption[lang]} aria-current={n === i}
                className={`shrink-0 overflow-hidden rounded-md transition ${s.phone ? "w-8" : "w-20"} ${n === i ? "ring-2 ring-sun" : "opacity-50 hover:opacity-100"}`}>
                <img src={thumb(s)} alt="" className="block w-full" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}
