/* Sends a demo's API and media requests to the backend running in the page's worker. */
const ROOT = new URL("./", location).pathname;
const WAIT_MS = 90000;
const PY = `${ROOT}_py/`;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) => { if (e.data === "claim") e.waitUntil(self.clients.claim()); });

const slugOf = (url) => { const m = new RegExp(`^${ROOT}([a-z]+)/`).exec(new URL(url).pathname); return m && m[1]; };

async function backend(client, request, path) {
  const body = ["GET", "HEAD"].includes(request.method) ? null : await request.arrayBuffer();
  const { port1, port2 } = new MessageChannel();
  const reply = await new Promise((resolve) => {
    port1.onmessage = (m) => resolve(m.data);
    setTimeout(() => resolve({ status: 504, headers: [], body: null }), WAIT_MS);
    client.postMessage({ demo: { method: request.method, url: path, headers: Object.fromEntries(request.headers), body } }, [port2]);
  });
  const empty = [204, 205, 304].includes(reply.status);
  return new Response(empty ? null : reply.body, { status: reply.status, headers: reply.headers.filter(([k]) => !/^(set-cookie|content-length|x-frame-options)$/i.test(k)) });
}

async function runtimeFile(request) {
  const cache = await caches.open("demo-python");
  const hit = await cache.match(request.url);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request.url, res.clone());
  return res;
}

async function route(event) {
  const { request } = event;
  const url = new URL(request.url);
  const nav = request.mode === "navigate";
  if (url.pathname.startsWith(PY)) return runtimeFile(request);
  let client = event.clientId ? await self.clients.get(event.clientId) : null;
  const slug = nav ? slugOf(request.url) : client && slugOf(client.url);
  if (!slug) return fetch(request);
  const base = `${ROOT}${slug}/`;
  const inside = url.pathname.startsWith(base);
  if (!inside && url.pathname.startsWith(ROOT)) return fetch(request);
  const path = inside ? url.pathname.slice(base.length - 1) : url.pathname;
  if (/^\/(api|media)\//.test(path)) {
    if (nav || !client) client = (await self.clients.matchAll({ type: "window" })).find((c) => c.id !== event.resultingClientId && slugOf(c.url) === slug);
    if (client) return backend(client, request, path + url.search);
    return Response.redirect(base);
  }
  if (nav) return /\.[a-z0-9]+$/i.test(path) ? fetch(request) : fetch(base); // the app's own router handles the path
  return inside ? fetch(request) : fetch(base + path.slice(1));
}

self.addEventListener("fetch", (e) => { if (new URL(e.request.url).origin === location.origin) e.respondWith(route(e)); });
