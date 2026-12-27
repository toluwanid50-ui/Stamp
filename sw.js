/* Stamp service worker: makes the app work offline.
   To ship an update, change VERSION below, then upload the files again. */
const VERSION = 'stamp-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon.png'];
const FONTS = VERSION + '-fonts';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('stamp-') && k !== VERSION && k !== FONTS && k !== 'stamp-share').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);

  /* Photos shared to the app from the phone's share sheet */
  if (r.method === 'POST' && u.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const fd = await r.formData(), files = fd.getAll('images');
        const c = await caches.open('stamp-share');
        for (const k of await c.keys()) await c.delete(k);
        let n = 0;
        for (const f of files) {
          if (f && f.size) {
            await c.put('./shared/' + (n++) + '-' + encodeURIComponent(f.name || 'image'), new Response(f, { headers: { 'Content-Type': f.type || 'image/jpeg', 'X-Name': encodeURIComponent(f.name || 'shared.jpg') } }));
          }
        }
        return Response.redirect('./?shared=' + n, 303);
      } catch (err) { return Response.redirect('./', 303); }
    })());
    return;
  }

  if (r.method !== 'GET') return;

  /* App files: serve from the cache at once, refresh it quietly in the background */
  if (u.origin === location.origin) {
    e.respondWith(
      caches.match(r, { ignoreSearch: true }).then(hit => {
        const net = fetch(r).then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(r, copy)); }
          return res;
        }).catch(() => hit || (r.mode === 'navigate' ? caches.match('./index.html') : undefined));
        return hit || net;
      })
    );
    return;
  }

  /* Google Fonts: keep a copy so the font still works offline */
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONTS).then(async c => {
        const hit = await c.match(r);
        const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
