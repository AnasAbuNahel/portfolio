import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactElement } from "react";

const VIEW = { w: 240, h: 288 };
const OUT_W = 1000;
const QUALITY = 0.86;
const MAX_ZOOM = 3;
const NUDGE = 8;

/** Position and zoom a chosen picture. Redrawing it on a canvas also drops the camera and location data stored in the file. */
export function PhotoCrop({ file, onDone, onCancel, onError }: { file: File; onDone: (dataUrl: string) => void; onCancel: () => void; onError: () => void }): ReactElement {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [at, setAt] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const fail = useRef(onError);
  fail.current = onError;

  useEffect(() => {
    const url = URL.createObjectURL(file);
    const i = new Image();
    i.onload = () => setImg(i);
    i.onerror = () => fail.current();
    i.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (!img) return <p>جارٍ فتح الصورة…</p>;

  const cover = Math.max(VIEW.w / img.naturalWidth, VIEW.h / img.naturalHeight);
  const size = (z: number) => ({ w: img.naturalWidth * cover * z, h: img.naturalHeight * cover * z });
  const clamp = (p: { x: number; y: number }, z = zoom) => {
    const s = size(z);
    const mx = (s.w - VIEW.w) / 2;
    const my = (s.h - VIEW.h) / 2;
    return { x: Math.min(Math.max(p.x, -mx), mx), y: Math.min(Math.max(p.y, -my), my) };
  };
  const { w, h } = size(zoom);
  const left = (VIEW.w - w) / 2 + at.x;
  const top = (VIEW.h - h) / 2 + at.y;

  const move = (e: PointerEvent): void => {
    if (!drag.current) return;
    const d = { x: e.clientX - drag.current.x, y: e.clientY - drag.current.y };
    drag.current = { x: e.clientX, y: e.clientY };
    setAt((p) => clamp({ x: p.x + d.x, y: p.y + d.y }));
  };
  const key = (e: KeyboardEvent): void => {
    const by: Record<string, [number, number]> = { ArrowLeft: [-NUDGE, 0], ArrowRight: [NUDGE, 0], ArrowUp: [0, -NUDGE], ArrowDown: [0, NUDGE] };
    if (!(e.key in by)) return;
    e.preventDefault();
    setAt((p) => clamp({ x: p.x + by[e.key][0], y: p.y + by[e.key][1] }));
  };
  const done = (): void => {
    const k = OUT_W / VIEW.w;
    const c = document.createElement("canvas");
    c.width = OUT_W;
    c.height = VIEW.h * k;
    const ctx = c.getContext("2d");
    if (!ctx) return onError();
    ctx.fillStyle = "#fff"; // transparent pictures get a white background
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, left * k, top * k, w * k, h * k);
    onDone(c.toDataURL("image/jpeg", QUALITY));
  };

  return (
    <div className="space-y-3">
      <div dir="ltr" tabIndex={0} role="group" aria-label="موضع الصورة: حرّكها بالسحب أو بأسهم لوحة المفاتيح" style={{ width: VIEW.w, height: VIEW.h }} onKeyDown={key}
        className="relative cursor-grab touch-none overflow-hidden rounded-3xl bg-surface-2 active:cursor-grabbing"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY }; }}
        onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
        <img src={img.src} alt="" draggable={false} className="absolute max-w-none select-none" style={{ width: w, height: h, left, top }} />
      </div>
      <p className="text-muted">اسحب الصورة ليظهر وجهك في الوسط.</p>
      <label className="block max-w-60">تكبير
        <input type="range" min={1} max={MAX_ZOOM} step={0.01} value={zoom} className="block w-full accent-accent-strong" onChange={(e) => { const z = Number(e.target.value); setZoom(z); setAt((p) => clamp(p, z)); }} />
      </label>
      <div className="flex gap-2">
        <button type="button" className="btn-sea" onClick={done}>استخدام الصورة</button>
        <button type="button" className="btn-line" onClick={onCancel}>إلغاء</button>
      </div>
    </div>
  );
}
