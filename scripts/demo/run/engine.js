/* Runs one project's Python backend. Shared between tabs where the browser allows it. */
const Q = new URL(location).searchParams;
const ID = Q.get("id");
const VERSION = Q.get("v");
const ROOT = new URL("../", location);
const SAVE_MS = 100;
const ports = new Set();
const jar = new Map(); // cookies, including the ones page scripts must not see
let py;
let boot;
let handle;
let stage = "python";
let saving;
let errors = [];

const all = (msg) => ports.forEach((p) => p.postMessage(msg));
const step = (s) => { stage = s; all({ stage }); };

/* ----- saved changes (this browser only) ----- */
const db = () => new Promise((ok, no) => {
  const r = indexedDB.open("portfolio-demos", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("state");
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
const store = async (mode, fn) => {
  const d = await db();
  return new Promise((ok, no) => { const r = fn(d.transaction("state", mode).objectStore("state")); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }).finally(() => d.close());
};
function save() {
  clearTimeout(saving);
  saving = setTimeout(() => {
    const p = boot.changed();
    const files = p.toJs({ dict_converter: Object.fromEntries });
    p.destroy();
    store("readwrite", (s) => s.put({ v: VERSION, files, jar: [...jar] }, ID)).catch(() => {}); // private windows may refuse
  }, SAVE_MS);
}

/* ----- requests ----- */
function keepCookie(line) {
  const [pair, ...attrs] = line.split(";").map((x) => x.trim());
  const name = pair.slice(0, pair.indexOf("="));
  const get = (k) => attrs.find((a) => a.toLowerCase().startsWith(`${k}=`))?.slice(k.length + 1);
  const gone = get("max-age") === "0" || (get("expires") && new Date(get("expires")) < new Date());
  if (gone) jar.delete(name);
  else jar.set(name, { value: pair.slice(name.length + 1), hidden: attrs.some((a) => a.toLowerCase() === "httponly") });
  return name;
}
const visible = () => [...jar].filter(([, c]) => !c.hidden).map(([n, c]) => [n, c.value]);

function ask({ method, url, headers = {}, body }) {
  const h = { ...headers, cookie: [...jar].map(([n, c]) => `${n}=${c.value}`).join("; ") };
  errors = [];
  const args = [py.toPy(h), py.toPy(new Uint8Array(body ?? 0))];
  const bytes = args[1].tobytes();
  const res = handle(method, url, args[0], bytes);
  const [status, list, data] = res.toJs();
  [...args, bytes, res].forEach((x) => x.destroy?.());
  list.filter(([k]) => k.toLowerCase() === "set-cookie").forEach(([, v]) => keepCookie(v));
  const events = boot.EVENTS.toJs({ dict_converter: Object.fromEntries });
  if (events.length) { boot.EVENTS.clear(); all({ events }); }
  if (status >= 500) all({ log: `${method} ${url}\n${errors.join("\n")}` });
  if (method !== "GET") save();
  return { status, headers: list, body: data.slice().buffer };
}

function signIn(cfg) {
  if (!cfg.login) return;
  const headers = { "content-type": "application/json" };
  const slash = cfg.kind === "django" ? "/" : "";
  if (slash) { ask({ method: "GET", url: "/api/auth/csrf/" }); headers["x-csrftoken"] = jar.get("csrftoken")?.value; }
  const { email, password } = cfg.accounts[0];
  ask({ method: "POST", url: `/api/auth/login${slash}`, headers, body: new TextEncoder().encode(JSON.stringify({ email, password })) });
}

let cfg;
async function start() {
  importScripts(new URL("_py/pyodide.js", ROOT));
  const [res, site] = await Promise.all([
    fetch(new URL(`${ID}/demo.json`, ROOT)).then((r) => r.json()),
    fetch(new URL(`${ID}/backend.zip?v=${VERSION}`, ROOT)).then((r) => { if (!r.ok) throw new Error(`backend ${r.status}`); return r.arrayBuffer(); }),
  ]);
  cfg = res;
  py = await loadPyodide({ indexURL: new URL("_py/", ROOT).href });
  py.setStderr({ batched: (line) => errors.push(line) });
  step("app");
  await py.loadPackage(["sqlite3", ...cfg.packages], { messageCallback: () => {} });
  py.unpackArchive(site, "zip", { extractDir: "/demo" });
  step("start");
  py.runPython("import sys; sys.path[:0] = ['/demo/app', '/demo/site']; sys.dont_write_bytecode = True");
  boot = py.pyimport("demo_boot");
  boot.setup(py.toPy(cfg), "/demo/data", location.origin, new URL(ID, ROOT).pathname);
  handle = boot.handle;
  boot.remember();
  const old = await store("readonly", (s) => s.get(ID)).catch(() => null);
  if (old?.v === VERSION) {
    boot.restore(py.toPy(old.files));
    old.jar.forEach(([n, c]) => jar.set(n, c));
  } else signIn(cfg);
}

const ready = start();
async function onMessage(port, { id, type, request }) {
  try {
    await ready;
    if (type === "request") {
      const reply = ask(request);
      port.postMessage({ id, reply, cookies: visible() }, [reply.body]);
    } else if (type === "reset") {
      jar.clear();
      boot.restore();
      signIn(cfg);
      clearTimeout(saving);
      await store("readwrite", (s) => s.delete(ID)).catch(() => {});
      port.postMessage({ id });
    }
  } catch (e) {
    port.postMessage({ id, error: String(e) });
  }
}
function join(port) {
  ports.add(port);
  port.onmessage = (m) => (m.data.type === "bye" ? ports.delete(port) : onMessage(port, m.data));
  port.postMessage({ stage });
  ready.then(() => port.postMessage({ stage: "ready", cookies: visible() }), (e) => port.postMessage({ stage: "failed", error: String(e) }));
}
if ("onconnect" in self) self.onconnect = (e) => join(e.ports[0]);
else join(self);
