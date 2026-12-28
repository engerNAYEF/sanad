const CACHE = "sanad-00d0ea99bb6a";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith("sanad-") && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
// الشبكة أولاً حتى تصل التحديثات (ومنها أرقام الطوارئ)، والنسخة المحفوظة عند انقطاعها
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
