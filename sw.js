// Network first, so updates arrive; the cached copy is used when offline or when the connection is too slow.
const CACHE = 'dead-vacancy-v2';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];
const cached = r => caches.match(r, { ignoreSearch: new URL(r.url).origin === location.origin, ignoreVary: true });

// Fetch the page's fonts during installation, so the first offline start already has them.
async function saveFonts(cache) {
  const page = await (await cache.match('./')).text();
  const link = page.match(/https:\/\/fonts\.googleapis\.com\/[^"]+/);
  if (!link) return;
  const css = await fetch(link[0].replace(/&amp;/g, '&'));
  if (!css.ok) return;
  const files = [...(await css.clone().text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
  await cache.put(css.url, css);
  await Promise.all(files.map(f => cache.add(f)));
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES);
  await saveFonts(cache).catch(() => {}); // the game also works with the system font
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('dead-vacancy-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const origin = new URL(e.request.url).origin;
  if (e.request.method !== 'GET') return;
  if (FONTS.includes(origin)) { e.respondWith(cached(e.request).then(r => r || fetch(e.request))); return; }
  if (origin !== location.origin) return;
  const net = fetch(e.request).then(async r => {
    if (r.ok) { const copy = r.clone(); await (await caches.open(CACHE)).put(e.request, copy); }
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(done => setTimeout(done, 4000)).then(() => cached(e.request)).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(async () => (await cached(e.request)) || Response.error()));
});
