// Offline: sofort aus dem Speicher zeigen, im Hintergrund neu laden (neue Version ab dem nächsten Öffnen)
const C = "vb-u18";
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.add("./"))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const q = e.request;
  if (q.method !== "GET" || new URL(q.url).origin !== location.origin) return;
  if (q.mode === "navigate" && !/\/(index\.html)?$/.test(new URL(q.url).pathname)) return; // nur die Planseite selbst
  const key = q.mode === "navigate" ? "./" : q;
  const netz = fetch(q).then(async r => { if (r.ok) await (await caches.open(C)).put(key, r.clone()); return r; });
  e.respondWith(caches.match(key).then(alt => alt || netz));
  e.waitUntil(netz.catch(() => {}));
});
