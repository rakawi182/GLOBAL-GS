const PREFIX = 'globalgs-';   // terdaftar di PREFIXES.md
const VERSION = '0ee3eb543ba2';
const CACHE = PREFIX + VERSION;
const DATA = PREFIX + 'data';        // dipertahankan antarversi
const FILES = [["bagian0.bin", 20971520], ["bagian1.bin", 20971520], ["bagian2.bin", 16567660], ["wsm-ae8772144b.bin", 1266212], ["gsr-e8ff3dfb4d.bin", 729296], ["sed-5c36c4f232.bin", 1992868], ["kode-01bbab70bc.bin", 288301]];               // [nama ber-hash, ukuran]
const RECIPE = [[6,0,31345],[0,30271,2063960],[6,31345,46],[0,2094277,3077552],[6,31391,45],[0,5171874,209964],[6,31436,21809],[0,5403647,316076],[6,53245,45],[0,5719768,45944],[6,53290,16730],[0,5782442,1453712],[6,70020,14889],[0,7251043,9668112],[6,84909,7275],[0,16926430,446640],[6,92184,47],[0,17373117,489380],[6,92231,47],[0,17862544,698560],[6,92278,47],[0,18561151,714912],[6,92325,47],[0,19276110,329644],[6,92372,47],[0,19605801,443076],[6,92419,47],[0,20048924,461840],[6,92466,47],[0,20510811,443304],[6,92513,47],[0,20954162,17358],[1,0,509378],[6,92560,47],[1,509425,566964],[6,92607,48],[1,1076437,548264],[6,92655,48],[1,1624749,474440],[6,92703,47],[1,2099236,141892],[6,92750,47],[1,2241175,378504],[6,92797,47],[1,2619726,864596],[6,92844,47],[1,3484369,559420],[6,92891,47],[1,4043836,233240],[6,92938,47],[1,4277123,420372],[6,92985,47],[1,4697542,801576],[6,93032,47],[1,5499165,841744],[6,93079,47],[1,6340956,988408],[6,93126,47],[1,7329411,889640],[6,93173,48],[1,8219099,516740],[6,93221,48],[1,8735887,190008],[6,93269,47],[1,8925942,135124],[6,93316,47],[1,9061113,68020],[6,93363,47],[1,9129180,364548],[6,93410,47],[1,9493775,470012],[6,93457,47],[1,9963834,219436],[6,93504,47],[1,10183317,374396],[6,93551,47],[1,10557760,617444],[6,93598,47],[1,11175251,675440],[6,93645,47],[1,11850738,504492],[6,93692,47],[1,12355277,653832],[6,93739,48],[1,13009157,337592],[6,93787,48],[1,13346797,152344],[6,93835,47],[1,13499188,141772],[6,93882,47],[1,13641007,99648],[6,93929,47],[1,13740702,100168],[6,93976,47],[1,13840917,503576],[6,94023,47],[1,14344540,652884],[6,94070,47],[1,14997471,137492],[6,94117,47],[1,15135010,522832],[6,94164,47],[1,15657889,414452],[6,94211,47],[1,16072388,233580],[6,94258,47],[1,16306015,281724],[6,94305,48],[1,16587787,637676],[6,94353,48],[1,17225511,282380],[6,94401,47],[1,17507938,79448],[6,94448,47],[1,17587433,63264],[6,94495,47],[1,17650744,71564],[6,94542,47],[1,17722355,438836],[6,94589,47],[1,18161238,186656],[6,94636,47],[1,18347941,175768],[6,94683,47],[1,18523756,241900],[6,94730,47],[1,18765703,187776],[6,94777,47],[1,18953526,147320],[6,94824,47],[1,19100893,138140],[6,94871,48],[1,19239081,304716],[6,94919,48],[1,19543845,247200],[6,94967,47],[1,19791092,276380],[6,95014,47],[1,20067519,372412],[6,95061,47],[1,20439978,363704],[6,95108,47],[1,20803729,167791],[2,0,350353],[6,95155,47],[2,350400,328464],[6,95202,47],[2,678911,380228],[6,95249,47],[2,1059186,327088],[6,95296,47],[2,1386321,340868],[6,95343,47],[2,1727236,388084],[6,95390,47],[2,2115367,300108],[6,95437,48],[2,2415523,382800],[6,95485,48],[2,2798371,569004],[6,95533,3382],[2,3370757,4673900],[6,98915,6340],[2,8050997,588292],[6,105255,11056],[2,8650345,301232],[6,116311,8037],[2,8959614,86040],[6,124348,7160],[2,9052814,1517300],[6,131508,6306],[2,10576420,1364412],[6,137814,21291],[2,11962123,395556],[6,159105,57197],[2,12414876,1135032],[6,216302,13591],[2,13563499,350144],[6,229893,3044],[2,13916687,145416],[6,232937,773],[2,14062876,349108],[6,233710,9177],[2,14421161,790376],[6,242887,6673],[2,15218210,1297308],[6,249560,5055],[2,16520573,34932],[6,254615,12174],[3,0,1266212],[6,266789,5142],[4,0,729296],[6,271931,7123],[5,0,1992868],[6,279054,9247]];             // [nomor berkas, awal, panjang] penyusun app.html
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
