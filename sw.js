/* Tara service worker: app shell cached on install, videos cached the first time they play. */
const V = 'tara-v8';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/fig.js', 'js/data.js', 'js/library.js', 'js/game.js', 'js/bodymap.js', 'js/app.js', 'js/p3d/engine.js', 'js/p3d/exercises.js', 'js/p3d/exercises2.js', 'js/p3d/exercises3.js', 'js/p3d/exercises4.js', 'js/vendor/three.module.min.js', 'manifest.webmanifest',
  'fonts/cairo-arabic-400-normal.woff2', 'fonts/cairo-arabic-700-normal.woff2', 'fonts/cairo-arabic-900-normal.woff2',
  'fonts/cairo-latin-400-normal.woff2', 'fonts/cairo-latin-700-normal.woff2', 'fonts/cairo-latin-900-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('.mp4')) {
    /* videos: serve whole file from cache (range requests answered from the cached copy) */
    e.respondWith(caches.open(V).then(async c => {
      const clean = new Request(u.origin + u.pathname);
      let r = await c.match(clean);
      if (!r) { r = await fetch(clean); if (r.ok) c.put(clean, r.clone()); }
      const range = e.request.headers.get('range');
      if (!range || !r.ok) return r;
      const buf = await r.arrayBuffer(); const m = /bytes=(\d+)-(\d*)/.exec(range); const start = +m[1], end = m[2] ? +m[2] : buf.byteLength - 1;
      return new Response(buf.slice(start, end + 1), { status: 206, headers: { 'Content-Type': 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
    }));
    return;
  }
  /* shell: network first so updates arrive, cache when offline */
  e.respondWith(fetch(e.request).then(r => { if (r.ok) caches.open(V).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
