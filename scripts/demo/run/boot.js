/* Opens a project: starts its backend in the browser, then loads its real frontend. */
const tag = document.querySelector("script[data-demo]");
const { id, v, name, accounts, app, size } = JSON.parse(tag.dataset.demo);
const BASE = new URL("./", tag.dataset.base ? new URL(tag.dataset.base, location) : location).pathname;
const RUN = new URL("./", import.meta.url);
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const lang = (read("portfolio-lang") ?? navigator.language).startsWith("ar") ? "ar" : "en";
try { if (!read(`${id}-lang`)) localStorage.setItem(`${id}-lang`, lang); } catch { /* the app falls back to its default */ }

const T = {
  ar: {
    title: `نجهّز ${name} لتجربته`, python: "تحميل الملفات الأساسية", app: "تحميل المشروع وبياناته التجريبية", start: "تجهيز المشروع",
    note: `يعمل المشروع كاملاً داخل متصفحك. يُحمَّل أول مرة نحو ${size} ميغابايت، ثم يفتح أسرع.`,
    failed: "تعذّر تشغيل المشروع في هذا المتصفح. حدّث المتصفح أو جرّب خارج وضع التصفح الخفي.", again: "إعادة المحاولة", back: "العودة إلى البورتفوليو",
    bar: "نسخة تجريبية", local: "كل ما تفعله هنا يبقى في متصفحك ولا يصل إلى أي أحد. لا تكتب بيانات حقيقية.", accounts: "حسابات الدخول", password: "كلمة المرور", reset: "البدء من جديد", close: "إغلاق", copy: "نسخ", copied: "تم النسخ",
  },
  en: {
    title: `Getting ${name} ready`, python: "Loading the basics", app: "Loading the project and its sample data", start: "Getting the project ready",
    note: `The whole project runs inside your browser. The first visit downloads about ${size} MB; after that it opens faster.`,
    failed: "This browser couldn't run the project. Update it, or try outside private browsing.", again: "Try again", back: "Back to the portfolio",
    bar: "Demo", local: "Everything you do stays in this browser and reaches nobody. Don't enter real details.", accounts: "Sign-in accounts", password: "Password", reset: "Start over", close: "Close", copy: "Copy", copied: "Copied",
  },
}[lang];
const HOME = new URL("../../", RUN).pathname;

const CSS = `
:host{all:initial;font-family:"Baloo Bhaijaan 2",Rubik,system-ui,"Segoe UI",Tahoma,sans-serif;font-size:16px;line-height:1.6;color:#fff}
*{box-sizing:border-box;margin:0;font:inherit;color:inherit}
.load{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;background:#13372b;text-align:start}
.load>div{width:min(26rem,100%)}h1{font-size:1.9rem;font-weight:700;line-height:1.3}
.track{height:10px;margin:22px 0 12px;border-radius:99px;background:#ffffff26;overflow:hidden}.track i{display:block;height:100%;width:8%;border-radius:99px;background:#ff9b3d;transition:width 1.2s ease-out}
.note{margin-top:18px;color:#cfe0d8}
button,a.b{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border:0;border-radius:99px;background:#ff9b3d;color:#13201b;font-weight:600;text-decoration:none;cursor:pointer}
a.b,button.q{background:#ffffff1f;color:#fff}button:focus-visible,a:focus-visible{outline:3px solid #fff;outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.pill{position:fixed;top:56%;right:0;z-index:2147482000;writing-mode:vertical-rl;min-height:0;width:34px;padding:14px 0;justify-content:center;font-size:.92rem;box-shadow:0 6px 20px #0005;background:#13372b;color:#fff;border:2px solid #ffffff40;border-right:0;border-radius:14px 0 0 14px}
.panel{position:fixed;bottom:14px;right:44px;z-index:2147482001;width:min(22rem,calc(100vw - 58px));max-height:calc(100dvh - 90px);overflow:auto;padding:20px;border-radius:24px;background:#13372b;box-shadow:0 20px 50px #0008}
.panel h2{font-size:1.25rem;font-weight:700}.panel h3{margin-top:14px;font-weight:700}.panel li{display:flex;align-items:center;gap:8px;padding:6px 0;list-style:none}.panel ul{padding:0}
.panel li div{flex:1;min-width:0}.panel bdi{display:block;overflow-wrap:anywhere;color:#cfe0d8;font-size:.95rem}.panel li button{padding:0 14px}
[hidden]{display:none!important}@media (prefers-reduced-motion:reduce){.track i{transition:none}}@media print{.pill,.panel{display:none}}`;
const host = document.createElement("div");
host.lang = lang;
const ui = host.attachShadow({ mode: "open" });
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
ui.append(Object.assign(document.createElement("style"), { textContent: CSS }));
const load = el(`<div class="load" dir="${lang === "ar" ? "rtl" : "ltr"}"><div><h1>${T.title}</h1><div class="track"><i></i></div><p role="status">${T.python}…</p><p class="note">${T.note}</p><div class="row"><a class="b" href="${HOME}">${T.back}</a></div></div></div>`);
ui.append(load);
document.body.append(host);

const progress = { python: 35, app: 70, start: 92, ready: 100 };
const show = (stage) => { load.querySelector("i").style.width = `${progress[stage] ?? 8}%`; if (T[stage]) load.querySelector("[role=status]").textContent = `${T[stage]}…`; };
function fail(error) {
  console.error("Demo failed:", error);
  load.querySelector(".track").hidden = true;
  load.querySelector("[role=status]").textContent = T.failed;
  if (!load.querySelector("button")) { const b = el(`<button type="button">${T.again}</button>`); b.onclick = () => location.reload(); load.querySelector(".row").prepend(b); }
}

/* ----- the backend's worker ----- */
function connect() {
  const url = new URL(`engine.js?id=${id}&v=${v}`, RUN);
  if (window.SharedWorker) { const w = new SharedWorker(url); w.onerror = fail; w.port.start(); addEventListener("pagehide", () => w.port.postMessage({ type: "bye" })); return w.port; }
  const w = new Worker(url);
  w.onerror = fail;
  return w;
}
const waiting = new Map();
let count = 0;
let known = [];
function setCookies(list) {
  known.filter((n) => !list.some(([k]) => k === n)).forEach((n) => { document.cookie = `${n}=; path=${BASE}; max-age=0`; });
  list.forEach(([n, value]) => { document.cookie = `${n}=${value}; path=${BASE}; samesite=lax`; });
  known = list.map(([n]) => n);
}
let port;
const send = (type, request) => new Promise((resolve, reject) => { waiting.set(++count, { resolve, reject }); port.postMessage({ id: count, type, request }); });

/* ----- live updates ----- */
const sockets = new Set();
class LocalSocket extends EventTarget {
  constructor(url) {
    super();
    this.group = `project.${/projects\/(\d+)/.exec(url)?.[1]}`;
    this.readyState = 0;
    sockets.add(this);
    setTimeout(async () => {
      if (this.readyState) return;
      this.readyState = 1;
      this.onopen?.(new Event("open"));
      const me = await fetch(`${BASE}api/auth/me/`).then((r) => r.json()).catch(() => null);
      const user = me?.user ?? me;
      if (user?.id) this.push({ type: "presence.join", user: { id: user.id, name: user.full_name || user.email } });
    });
  }
  push(data) { if (this.readyState === 1) this.onmessage?.({ data: JSON.stringify(data) }); }
  send() { /* only presence greetings, which have nobody to reach here */ }
  close() { this.readyState = 3; sockets.delete(this); }
}
const RealSocket = window.WebSocket;
window.WebSocket = function (url, p) { return new URL(url, location).pathname.startsWith("/ws/") ? new LocalSocket(url) : new RealSocket(url, p); };

const POLL_MS = 1500;
window.EventSource = class extends EventTarget {
  static OPEN = 1;
  constructor(url) {
    super();
    this.readyState = 0;
    const u = new URL(url, location);
    let last = u.searchParams.get("after");
    const tick = async () => {
      try {
        u.searchParams.set("after", last);
        const res = await fetch(u);
        if (this.readyState === 2) return;
        if (!res.ok) throw new Error(res.status);
        if (!this.readyState) { this.readyState = 1; this.onopen?.(new Event("open")); }
        for (const block of (await res.text()).split("\n\n")) {
          const f = Object.fromEntries(block.split("\n").filter((l) => /^\w+:/.test(l)).map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
          if (f.id) last = f.id;
          if (f.data !== undefined) this.dispatchEvent(new MessageEvent(f.event ?? "message", { data: f.data, lastEventId: f.id }));
        }
      } catch { this.onerror?.(new Event("error")); }
      if (this.readyState !== 2) this.timer = setTimeout(tick, POLL_MS);
    };
    tick();
  }
  close() { this.readyState = 2; clearTimeout(this.timer); }
};

/* Plain links to "/something" belong to this project, not to the portfolio. */
addEventListener("click", (e) => {
  const a = e.target.closest?.("a[href^='/']");
  if (a && !a.pathname.startsWith(BASE)) a.href = BASE + a.getAttribute("href").slice(1);
}, true);

/* ----- accounts and reset ----- */
function toolbar() {
  const pill = el(`<button type="button" class="pill" aria-expanded="false" dir="${lang === "ar" ? "rtl" : "ltr"}">${T.bar}</button>`);
  const panel = el(`<section class="panel" hidden aria-label="${T.bar}" dir="${lang === "ar" ? "rtl" : "ltr"}"><h2>${name}</h2><p>${T.local}</p><h3>${T.accounts}</h3><ul></ul><div class="row"><button type="button" class="reset q">${T.reset}</button><a class="b" href="${HOME}">${T.back}</a></div></section>`);
  for (const a of accounts) {
    const li = el(`<li><div>${a.label[lang]}<bdi>${a.email}</bdi><bdi>${T.password}: ${a.password}</bdi></div><button type="button" class="q" aria-label="${T.copy} ${a.email}">${T.copy}</button></li>`);
    li.querySelector("button").onclick = async (e) => { const b = e.currentTarget; await navigator.clipboard.writeText(a.email).catch(() => {}); b.textContent = T.copied; setTimeout(() => { b.textContent = T.copy; }, 1500); };
    panel.querySelector("ul").append(li);
  }
  const toggle = (open) => { panel.hidden = !open; pill.setAttribute("aria-expanded", open); };
  pill.onclick = () => toggle(panel.hidden);
  ui.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { toggle(false); pill.focus(); } });
  addEventListener("pointerdown", (e) => { if (!e.composedPath().includes(host)) toggle(false); });
  panel.querySelector(".reset").onclick = async () => { await send("reset"); location.replace(BASE); };
  ui.append(panel, pill);
}

async function open() {
  if (!("serviceWorker" in navigator)) throw new Error("no service worker");
  await navigator.serviceWorker.register(new URL("../sw.js", RUN), { scope: new URL("../", RUN).pathname });
  const reg = await navigator.serviceWorker.ready;
  if (!navigator.serviceWorker.controller) {
    const taken = new Promise((r) => { navigator.serviceWorker.addEventListener("controllerchange", r, { once: true }); });
    reg.active.postMessage("claim");
    await taken;
  }
  port = connect();
  const cookies = await new Promise((resolve, reject) => {
    port.onmessage = ({ data }) => {
      if (data.stage) { show(data.stage); if (data.stage === "ready") resolve(data.cookies); if (data.stage === "failed") reject(new Error(data.error)); }
      if (data.log) console.warn(data.log);
      if (data.events) data.events.forEach(([group, m]) => sockets.forEach((s) => { if (s.group === group) s.push({ type: m.event, payload: m.payload, actor: m.actor }); }));
      if (data.id) {
        const w = waiting.get(data.id);
        waiting.delete(data.id);
        if (data.cookies) setCookies(data.cookies);
        if (data.error) w.reject(new Error(data.error)); else w.resolve(data.reply);
      }
    };
  });
  known = document.cookie.split("; ").map((c) => c.split("=")[0]).filter(Boolean);
  setCookies(cookies);
  navigator.serviceWorker.addEventListener("message", async (e) => {
    if (!e.data.demo) return;
    const reply = await send("request", e.data.demo).catch((err) => { console.error(err); return { status: 500, headers: [["content-type", "application/json"]], body: new TextEncoder().encode('{"error":"The demo backend failed."}').buffer }; });
    e.ports[0].postMessage(reply);
  });
  navigator.serviceWorker.startMessages();
  const deep = new URLSearchParams(location.search).get("open"); // from the site's 404 page
  if (deep) history.replaceState(null, "", BASE + deep.replace(/^\/+/, ""));
  await import(app);
  toolbar();
  load.remove();
}
open().catch(fail);
