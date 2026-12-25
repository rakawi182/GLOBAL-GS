const PREFIX = 'globalgs-';   // terdaftar di PREFIXES.md
const VERSION = '4a2381820212';
const CACHE = PREFIX + VERSION;
const DATA = PREFIX + 'data';        // dipertahankan antarversi
const FILES = [["bagian0.bin", 20971520], ["bagian1.bin", 20971520], ["bagian2.bin", 16567660], ["kode-cd330530d0.bin", 265782]];               // [nama ber-hash, ukuran]
const RECIPE = [[3,0,30357],[0,30271,2063960],[3,30357,46],[0,2094277,3077552],[3,30403,45],[0,5171874,209964],[3,30448,21809],[0,5403647,316076],[3,52257,45],[0,5719768,45944],[3,52302,16730],[0,5782442,1453712],[3,69032,14889],[0,7251043,9668112],[3,83921,7275],[0,16926430,446640],[3,91196,47],[0,17373117,489380],[3,91243,47],[0,17862544,698560],[3,91290,47],[0,18561151,714912],[3,91337,47],[0,19276110,329644],[3,91384,47],[0,19605801,443076],[3,91431,47],[0,20048924,461840],[3,91478,47],[0,20510811,443304],[3,91525,47],[0,20954162,17358],[1,0,509378],[3,91572,47],[1,509425,566964],[3,91619,48],[1,1076437,548264],[3,91667,48],[1,1624749,474440],[3,91715,47],[1,2099236,141892],[3,91762,47],[1,2241175,378504],[3,91809,47],[1,2619726,864596],[3,91856,47],[1,3484369,559420],[3,91903,47],[1,4043836,233240],[3,91950,47],[1,4277123,420372],[3,91997,47],[1,4697542,801576],[3,92044,47],[1,5499165,841744],[3,92091,47],[1,6340956,988408],[3,92138,47],[1,7329411,889640],[3,92185,48],[1,8219099,516740],[3,92233,48],[1,8735887,190008],[3,92281,47],[1,8925942,135124],[3,92328,47],[1,9061113,68020],[3,92375,47],[1,9129180,364548],[3,92422,47],[1,9493775,470012],[3,92469,47],[1,9963834,219436],[3,92516,47],[1,10183317,374396],[3,92563,47],[1,10557760,617444],[3,92610,47],[1,11175251,675440],[3,92657,47],[1,11850738,504492],[3,92704,47],[1,12355277,653832],[3,92751,48],[1,13009157,337592],[3,92799,48],[1,13346797,152344],[3,92847,47],[1,13499188,141772],[3,92894,47],[1,13641007,99648],[3,92941,47],[1,13740702,100168],[3,92988,47],[1,13840917,503576],[3,93035,47],[1,14344540,652884],[3,93082,47],[1,14997471,137492],[3,93129,47],[1,15135010,522832],[3,93176,47],[1,15657889,414452],[3,93223,47],[1,16072388,233580],[3,93270,47],[1,16306015,281724],[3,93317,48],[1,16587787,637676],[3,93365,48],[1,17225511,282380],[3,93413,47],[1,17507938,79448],[3,93460,47],[1,17587433,63264],[3,93507,47],[1,17650744,71564],[3,93554,47],[1,17722355,438836],[3,93601,47],[1,18161238,186656],[3,93648,47],[1,18347941,175768],[3,93695,47],[1,18523756,241900],[3,93742,47],[1,18765703,187776],[3,93789,47],[1,18953526,147320],[3,93836,47],[1,19100893,138140],[3,93883,48],[1,19239081,304716],[3,93931,48],[1,19543845,247200],[3,93979,47],[1,19791092,276380],[3,94026,47],[1,20067519,372412],[3,94073,47],[1,20439978,363704],[3,94120,47],[1,20803729,167791],[2,0,350353],[3,94167,47],[2,350400,328464],[3,94214,47],[2,678911,380228],[3,94261,47],[2,1059186,327088],[3,94308,47],[2,1386321,340868],[3,94355,47],[2,1727236,388084],[3,94402,47],[2,2115367,300108],[3,94449,48],[2,2415523,382800],[3,94497,48],[2,2798371,569004],[3,94545,3382],[2,3370757,4673900],[3,97927,6340],[2,8050997,588292],[3,104267,11056],[2,8650345,301232],[3,115323,8037],[2,8959614,86040],[3,123360,7160],[2,9052814,1517300],[3,130520,6306],[2,10576420,1364412],[3,136826,21291],[2,11962123,395556],[3,158117,57197],[2,12414876,1135032],[3,215314,13591],[2,13563499,350144],[3,228905,3044],[2,13916687,145416],[3,231949,773],[2,14062876,349108],[3,232722,9177],[2,14421161,790376],[3,241899,6673],[2,15218210,1297308],[3,248572,5055],[2,16520573,34932],[3,253627,12155]];             // [nomor berkas, awal, panjang] penyusun app.html
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

async function get(cache, url, size) {
  const r = await fetch(url + '?v=' + VERSION, {cache: 'no-store'});
  if (!r.ok) throw new Error(url + ' ' + r.status);
  const b = await r.blob();
  if (size && b.size !== size) throw new Error(url + ' size mismatch');
  await cache.put(url, new Response(b, {headers: r.headers}));
}

// Unduh hanya berkas yang belum ada.
async function fill() {
  const c = await caches.open(CACHE), d = await caches.open(DATA);
  for (const u of SHELL) if (!await c.match(u)) await get(c, u);
  const miss = [];
  for (const f of FILES) if (!await d.match(f[0])) miss.push(f);
  for (let i = 0; i < miss.length; i++) {
    for (const w of await clients.matchAll({includeUncontrolled: true}))
      if (w.url.startsWith(self.registration.scope))   // jangan kirim ke aplikasi lain
        w.postMessage({done: i + 1, total: miss.length});
    const [u, size] = miss[i], old = await caches.match(u);   // cache versi lama
    const b = old && await old.blob();
    if (b && b.size === size) await d.put(u, new Response(b));
    else await get(d, u, size);
  }
}

self.addEventListener('install', e => e.waitUntil((async () => {
  await fill();
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys())
    if ((k.startsWith(PREFIX) && k !== CACHE && k !== DATA) || /^globe-[0-9a-f]{12}$/.test(k)) await caches.delete(k);
  const d = await caches.open(DATA), keep = FILES.map(f => new URL(f[0], self.registration.scope).href);
  for (const q of await d.keys()) if (!keep.includes(q.url)) await d.delete(q);
  await clients.claim();
})()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith((async () => {
    if (url.pathname.endsWith('/app.html')) {
      try {
        await fill();   // pulihkan bila cache terhapus
        const d = await caches.open(DATA), blobs = [];
        for (const [f] of FILES) blobs.push(await (await d.match(f)).blob());
        return new Response(new Blob(RECIPE.map(([i, a, n]) => blobs[i].slice(a, a + n))),
          {headers: {'Content-Type': 'text/html; charset=utf-8'}});
      } catch (_) {
        return new Response('Data belum lengkap. Sambungkan internet lalu muat ulang.',
          {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
      }
    }
    const c = await caches.open(CACHE);
    return (await c.match(e.request, {ignoreSearch: true})) || fetch(e.request);
  })());
});
