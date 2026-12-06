const CACHE = "golfstats-v55";
const FILES = ["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "bg.jpg", "logo.png", "tpl/3.jpg?v=4", "tpl/4.jpg?v=4", "tpl/5.jpg?v=4", "gk/data.js", "gk/A1.jpg", "gk/A2.jpg", "gk/A3.jpg", "gk/A4.jpg", "gk/A5.jpg", "gk/A6.jpg", "gk/A7.jpg", "gk/A8.jpg", "gk/A9.jpg", "gk/B1.jpg", "gk/B2.jpg", "gk/B3.jpg", "gk/B4.jpg", "gk/B5.jpg", "gk/B6.jpg", "gk/B7.jpg", "gk/B8.jpg", "gk/B9.jpg", "gk/C1.jpg", "gk/C2.jpg", "gk/C3.jpg", "gk/C4.jpg", "gk/C5.jpg", "gk/C6.jpg", "gk/C7.jpg", "gk/C8.jpg", "gk/C9.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {cache: "reload"})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  const fresh = e.request.mode === "navigate" || /\.(html|js|json)$/.test(url.pathname) || url.pathname.endsWith("/");
  if (fresh){
    // Netz zuerst: neue Versionen kommen sofort an, offline gilt der Cache
    e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => { if (r && r.ok){ const c2 = r.clone(); caches.open(CACHE).then(c => c.put(e.request, c2)); } return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}).then(h => h || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r && r.ok){ const c2 = r.clone(); caches.open(CACHE).then(c => c.put(e.request, c2)); } return r; })));
});
