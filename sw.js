const CACHE = "pb-app-v14";
const FONT_CACHE = "pb-fonts-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./bg-legs.webp",
  "./bg-push.webp",
  "./bg-pull.webp",
  "./bg-rest.webp"
];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // Google Fonts: cache-first so the app keeps its look offline in the gym
  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.open(FONT_CACHE).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(res => {
        // ok = CORS response; opaque = no-cors (status unknown but cacheable)
        if (res.ok || res.type === "opaque") c.put(e.request, res.clone());
        return res;
      }).catch(() => Response.error())))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;
  // Network-first so Vercel updates apply immediately, falling back to cache offline.
  // Only good responses are cached, so a server error never replaces the working copy.
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
          return res;
        }
        return caches.match(e.request).then(r => r || res);
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
