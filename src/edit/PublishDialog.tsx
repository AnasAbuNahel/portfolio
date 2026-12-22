import { useEffect, useRef, useState, type FormEvent, type ReactElement } from "react";
import type { Profile } from "../profile";
import { ACTIONS_URL, liveRev, NEW_KEY_URL, publish, PublishError, type Edits, type Failure } from "./github";

const POLL_MS = 6000;
const MAX_POLLS = 60;
const FAILURES: Record<Failure, string> = {
  key: "رفض جيت هب المفتاح. تأكد أنك نسخته كاملاً وأن مدته لم تنتهِ، أو أنشئ مفتاحاً جديداً.",
  access: "هذا المفتاح لا يملك صلاحية التعديل. أنشئ مفتاحاً جديداً واختر مستودع portfolio مع صلاحية Contents: Read and write.",
  changed: "نُشرت نسخة أحدث من الموقع بعد أن بدأت التعديل، فلم أستبدلها. نزّل نسخة من تعديلاتك، ثم أعد تحميل الصفحة وابدأ من النسخة الحالية.",
  offline: "تعذّر الاتصال بجيت هب. تحقّق من الإنترنت ثم حاول مرة أخرى. تعديلاتك محفوظة.",
  github: "تعذّر على جيت هب إكمال النشر. تعديلاتك محفوظة، حاول مرة أخرى بعد قليل.",
};
type Stage = "form" | "sending" | "building" | "live" | "slow";

export function PublishDialog({ open, edits, onClose, onPublished }: { open: boolean; edits: Edits; onClose: () => void; onPublished: (p: Profile) => void }): ReactElement {
  const ref = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState(""); // kept in memory only, never stored by the page
  const [stage, setStage] = useState<Stage>("form");
  const [failure, setFailure] = useState<Failure | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) { setStage("form"); setFailure(null); d?.showModal(); }
    if (!open && d?.open) d.close();
  }, [open]);

  const waitUntilLive = async (rev: number): Promise<void> => {
    for (let i = 0; i < MAX_POLLS; i += 1) {
      await new Promise((r) => setTimeout(r, POLL_MS));
      if ((await liveRev().catch(() => -1)) >= rev) return setStage("live");
    }
    setStage("slow");
  };
  const submit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    setFailure(null);
    setStage("sending");
    try {
      const done = await publish(key.trim(), edits);
      onPublished(done);
      setStage("building");
      await waitUntilLive(done.rev);
    } catch (err) {
      setFailure(err instanceof PublishError ? err.reason : "github");
      setStage("form");
    }
  };

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="publish-title" className="m-auto w-[min(34rem,calc(100vw-2rem))] rounded-3xl bg-surface p-6 text-fg backdrop:bg-black/60 sm:p-8">
      <h2 id="publish-title" className="text-2xl font-bold">نشر التعديلات</h2>
      {(stage === "form" || stage === "sending") && (
        <form onSubmit={submit} className="mt-3 space-y-4">
          <p>لإثبات أنك صاحب الموقع، الصق مفتاح النشر الخاص بك من جيت هب.</p>
          <input type="text" name="username" autoComplete="username" value="portfolio-editor" readOnly hidden />
          <label className="block font-medium">مفتاح النشر
            <input type="password" name="password" autoComplete="current-password" required dir="ltr" value={key} onChange={(e) => setKey(e.target.value)} className="mt-1 min-h-12 w-full rounded-xl border-2 border-line bg-bg px-3" />
          </label>
          {failure && <p role="alert" className="font-medium text-[#b3261e]">{FAILURES[failure]}</p>}
          <details className="rounded-2xl bg-surface-2 px-4 py-3">
            <summary className="cursor-pointer font-bold">ليس لدي مفتاح</summary>
            <ol className="mt-2 list-decimal space-y-1.5 ps-5">
              <li><a className="font-medium text-accent underline underline-offset-4" href={NEW_KEY_URL} target="_blank" rel="noreferrer">افتح صفحة إنشاء المفتاح في جيت هب</a> وسجّل الدخول.</li>
              <li>عند <bdi>Repository access</bdi> اختر <bdi>Only select repositories</bdi>، ثم <bdi>portfolio</bdi> فقط.</li>
              <li>تأكد أن صلاحية <bdi>Contents</bdi> هي <bdi>Read and write</bdi>.</li>
              <li>اضغط <bdi>Generate token</bdi>، وانسخ المفتاح والصقه هنا.</li>
            </ol>
            <p className="mt-2">احفظه في مدير كلمات المرور في متصفحك، ولا ترسله إلى أحد. مدته 90 يوماً، وهذه الصفحة لا تخزّنه.</p>
          </details>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn-sun" disabled={stage === "sending"}>{stage === "sending" ? "جارٍ الإرسال…" : "نشر التعديلات"}</button>
            <button type="button" className="btn-line" onClick={onClose} disabled={stage === "sending"}>إلغاء</button>
          </div>
        </form>
      )}
      <div role="status">
        {stage === "building" && <p className="mt-3">حُفظت تعديلاتك في جيت هب، ويجري الآن تحديث الموقع. يستغرق هذا دقيقتين تقريباً، ويمكنك إغلاق الصفحة.</p>}
        {stage === "live" && <p className="mt-3 text-lg font-medium">التعديلات منشورة وتظهر الآن لزوار الموقع.</p>}
        {stage === "slow" && <p className="mt-3">حُفظت تعديلاتك، لكن الموقع لم يتحدّث بعد. <a className="text-accent underline" href={ACTIONS_URL} target="_blank" rel="noreferrer">تابع حالة النشر في جيت هب</a>.</p>}
      </div>
      {["building", "live", "slow"].includes(stage) && (
        <div className="mt-5 flex flex-wrap gap-2">
          {stage === "live" && <a className="btn-sun" href={import.meta.env.BASE_URL}>عرض الموقع</a>}
          <button type="button" className="btn-line" onClick={onClose}>إغلاق</button>
        </div>
      )}
    </dialog>
  );
}
