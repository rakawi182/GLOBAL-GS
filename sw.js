const PREFIX = 'globalgs-';   // terdaftar di PREFIXES.md
const VERSION = 'e51f2e2ccd87';
const CACHE = PREFIX + VERSION;
const PARTS = [["bagian0.bin", 20971520], ["bagian1.bin", 20971520], ["bagian2.bin", 16567660]];
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

async function get(cache, url, size) {
  const r = await fetch(url + '?v=' + VERSION, {cache: 'no-store'});
  if (!r.ok) throw new Error(url + ' ' + r.status);
  const b = await r.blob();
  if (size && b.size !== size) throw new Error(url + ' size mismatch');
  await cache.put(url, new Response(b, {headers: r.headers}));
}

// Unduh berkas yang belum ada di cache milik sendiri.
async function fill(c) {
  for (const u of SHELL) if (!await c.match(u)) await get(c, u);
  for (let i = 0; i < PARTS.length; i++) {
    const [u, size] = PARTS[i];
    if (await c.match(u)) continue;
    for (const w of await clients.matchAll({includeUncontrolled: true}))
      if (w.url.startsWith(self.registration.scope))   // jangan kirim ke aplikasi lain
        w.postMessage({done: i + 1, total: PARTS.length});
    await get(c, u, size);
  }
}

self.addEventListener('install', e => e.waitUntil((async () => {
  await fill(await caches.open(CACHE));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys())
    // cache sendiri versi lama, dan cache rilis awal (globe-<12 heksa>)
    if ((k.startsWith(PREFIX) && k !== CACHE) || /^globe-[0-9a-f]{12}$/.test(k)) await caches.delete(k);
  await clients.claim();
})()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (url.pathname.endsWith('/app.html')) {
      const blobs = [];
      try {
        await fill(c);   // pulihkan bila cache terhapus
        for (const [u] of PARTS) blobs.push(await (await c.match(u)).blob());
        // Chrome membaca manifest dari halaman yang tampil, jadi sisipkan ke app.html.
        const i = (await blobs[0].slice(0, 1024).text()).indexOf('<head>');
        if (i >= 0) blobs.splice(0, 1, blobs[0].slice(0, i + 6),
          '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png">',
          blobs[0].slice(i + 6));
      } catch (_) {
        return new Response('Data belum lengkap. Sambungkan internet lalu muat ulang.',
          {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
      }
      return new Response(new Blob(blobs), {headers: {'Content-Type': 'text/html; charset=utf-8'}});
    }
    return (await c.match(e.request, {ignoreSearch: true})) || fetch(e.request);
  })());
});
