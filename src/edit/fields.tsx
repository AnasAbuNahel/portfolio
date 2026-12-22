import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useId, type ReactElement, type ReactNode } from "react";
import type { Problem, Text } from "../profile";

const BOX = "w-full min-h-11 rounded-xl border-2 bg-surface px-3 py-1.5 transition focus:border-accent";
const MESSAGE: Record<Problem["kind"], string> = { empty: "لا تترك هذا الحقل فارغاً.", long: "النص أطول من 700 حرف، اختصره.", format: "تحقّق من الصيغة." };

export function Line({ label, value, onChange, problem, hint, type = "text", rows, lang }: { label: string; value: string; onChange: (v: string) => void; problem?: Problem; hint?: string; type?: string; rows?: number; lang?: "ar" | "en" }): ReactElement {
  const id = useId();
  const note = problem ? (problem.kind === "format" && hint) || MESSAGE[problem.kind] : hint;
  const shared = {
    id, value, "aria-invalid": !!problem, "aria-describedby": note ? `${id}-n` : undefined, dir: lang === "ar" ? "rtl" : "ltr", lang,
    className: `${BOX} ${problem ? "border-[#b3261e]" : "border-line"}`,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[0.95rem] font-medium">{label}</label>
      {rows ? <textarea {...shared} rows={rows} onChange={(e) => onChange(e.target.value)} /> : <input {...shared} type={type} onChange={(e) => onChange(e.target.value)} />}
      {note && <p id={`${id}-n`} className={`mt-1 text-[0.95rem] ${problem ? "font-medium text-[#b3261e]" : "text-muted"}`}>{note}</p>}
    </div>
  );
}

/** One piece of text in both languages. */
export function Both({ label, at, value, onChange, find, rows }: { label: string; at: string; value: Text; onChange: (t: Text) => void; find: (at: string) => Problem | undefined; rows?: number }): ReactElement {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-1 text-lg font-bold">{label}</legend>
      <Line label="بالعربية" lang="ar" value={value.ar} rows={rows} problem={find(`${at}.ar`)} onChange={(ar) => onChange({ ...value, ar })} />
      <Line label="بالإنجليزية" lang="en" value={value.en} rows={rows} problem={find(`${at}.en`)} onChange={(en) => onChange({ ...value, en })} />
    </fieldset>
  );
}

const swap = <T,>(list: T[], i: number, j: number): T[] => list.map((x, n) => { if (n === i) return list[j]; return n === j ? list[i] : x; });

export function MoveButtons({ name, index, count, onMove }: { name: string; index: number; count: number; onMove: (to: number) => void }): ReactElement {
  const btn = "grid size-11 place-items-center rounded-full transition hover:bg-surface-2 disabled:opacity-30";
  return (
    <>
      <button type="button" className={btn} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`نقل للأعلى: ${name}`}><ArrowUp className="size-4" aria-hidden /></button>
      <button type="button" className={btn} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`نقل للأسفل: ${name}`}><ArrowDown className="size-4" aria-hidden /></button>
    </>
  );
}

/** A list the owner can add to, reorder and remove from. */
export function List<T>({ items, onChange, blank, addLabel, title, children }: { items: T[]; onChange: (items: T[]) => void; blank: () => T; addLabel: string; title: (item: T, i: number) => string; children: (item: T, set: (item: T) => void, i: number) => ReactNode }): ReactElement {
  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const name = title(item, i);
        return (
          <details key={i} open={!name || undefined} className="rounded-2xl border-2 border-line bg-surface">
            <summary className="cursor-pointer px-4 py-3 font-bold">{name || "عنصر جديد"}</summary>
            <div className="space-y-5 border-t-2 border-line p-4">
              {children(item, (next) => onChange(items.map((x, n) => (n === i ? next : x))), i)}
              <div className="flex items-center">
                <MoveButtons name={name} index={i} count={items.length} onMove={(to) => onChange(swap(items, i, to))} />
                <button type="button" onClick={() => onChange(items.filter((_, n) => n !== i))} disabled={items.length === 1} className="ms-auto inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium text-[#b3261e] transition hover:bg-[#b3261e]/10 disabled:opacity-30"><Trash2 className="size-4" aria-hidden /> حذف</button>
              </div>
            </div>
          </details>
        );
      })}
      <button type="button" className="btn-line" onClick={() => onChange([...items, blank()])}><Plus className="size-4" aria-hidden /> {addLabel}</button>
    </div>
  );
}
