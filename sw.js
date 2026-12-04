const V = "kisova-v8";
const FILES = ["./", "index.html", "style.css", "script.js", "manifest.webmanifest", "icon.svg"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const simpan = (res) => {
    if (res && (res.ok || res.type === "opaque")) { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); }
    return res;
  };
  if (new URL(r.url).origin === location.origin) {
    e.respondWith(fetch(r).then(simpan).catch(() => caches.match(r)));
  } else {
    e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then(simpan)));
  }
});
