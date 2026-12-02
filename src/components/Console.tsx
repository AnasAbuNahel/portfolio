import { useEffect, useState, type ReactElement } from "react";
import { PROJECTS, type Lang, type Project } from "../content";
import { responseBody } from "../response";
import type { Copy } from "../content";

const TYPE_INTERVAL_MS = 9;
const CHARS_PER_TICK = 3;

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

interface Props {
  lang: Lang;
  t: Copy;
  onShow: (id: string) => void;
}

/** The hero's request/response console: pick a need, get the project built for it. */
export function Console({ lang, t, onShow }: Props): ReactElement {
  const [active, setActive] = useState<Project>(PROJECTS[0]);
  const full = responseBody(active);
  const [shown, setShown] = useState(full.length);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(full.length);
      return;
    }
    const timer = setInterval(() => {
      setShown((n) => {
        if (n >= full.length) {
          clearInterval(timer);
          return n;
        }
        return n + CHARS_PER_TICK;
      });
    }, TYPE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [full]);

  const pick = (p: Project): void => {
    setActive(p);
    setShown(0);
  };

  return (
    <div className="relative">
      <p className="font-semibold">{t.consoleAsk}</p>
      <p className="text-sm text-muted">{t.consoleHint}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t.consoleAsk}>
        {PROJECTS.map((p) => {
          const on = p.id === active.id;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => pick(p)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${on ? "border-accent-strong bg-accent-strong text-white" : "border-line bg-surface hover:border-accent"}`}
            >
              {p.need[lang]}
            </button>
          );
        })}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/5 bg-sea-deep dark:bg-[#0b2232] text-[13px] leading-relaxed text-white shadow-[0_30px_60px_-30px_rgb(8_58_80/.6)]" dir="ltr">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="ms-3 font-mono text-[12px] text-white/50">anasabunahel.github.io</span>
        </div>
        <pre className="overflow-x-auto px-4 pb-1 pt-3 font-mono" aria-label="Request">
          <span className="text-sun">POST</span> /projects{"\n"}
          {`{ "need": "${active.need.en.toLowerCase()}" }`}
        </pre>
        <pre className="min-h-[188px] overflow-x-auto px-4 pb-4 pt-2 font-mono" aria-live="polite" aria-label="Response">
          <span className="text-emerald-300">201 Created</span>{"\n"}
          <span className={shown < full.length ? "caret" : ""}>{full.slice(0, shown)}</span>
        </pre>
        <div className="border-t border-white/10 px-4 py-3">
          <button type="button" onClick={() => onShow(active.id)} className="font-sans text-sm font-semibold text-sun underline-offset-4 hover:underline">
            {t.consoleSee}: {active.name}
          </button>
        </div>
      </div>
    </div>
  );
}
