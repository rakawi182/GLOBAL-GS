const PREFIX = 'globalgs-';   // terdaftar di PREFIXES.md
const VERSION = 'c2190963f736';
const CACHE = PREFIX + VERSION;
const DATA = PREFIX + 'data';        // dipertahankan antarversi
const FILES = [["bagian0.bin", 20971520], ["bagian1.bin", 20971520], ["bagian2.bin", 16567660], ["wsm-ae8772144b.bin", 1266212], ["gsr-e8ff3dfb4d.bin", 729296], ["sed-5c36c4f232.bin", 1992868], ["tmo-b9b564c3a7.bin", 801204], ["pzd-2e458e05f8.bin", 2091636], ["lpd-1c06de8a28.bin", 313132], ["pdm-1d7621b706.bin", 3660568], ["kode-12009d64c3.bin", 315418]];               // [nama ber-hash, ukuran]
const RECIPE = [[10,0,32158],[0,30271,2063960],[10,32158,46],[0,2094277,3077552],[10,32204,45],[0,5171874,209964],[10,32249,21809],[0,5403647,316076],[10,54058,45],[0,5719768,45944],[10,54103,16730],[0,5782442,1453712],[10,70833,14889],[0,7251043,9668112],[10,85722,7275],[0,16926430,446640],[10,92997,47],[0,17373117,489380],[10,93044,47],[0,17862544,698560],[10,93091,47],[0,18561151,714912],[10,93138,47],[0,19276110,329644],[10,93185,47],[0,19605801,443076],[10,93232,47],[0,20048924,461840],[10,93279,47],[0,20510811,443304],[10,93326,47],[0,20954162,17358],[1,0,509378],[10,93373,47],[1,509425,566964],[10,93420,48],[1,1076437,548264],[10,93468,48],[1,1624749,474440],[10,93516,47],[1,2099236,141892],[10,93563,47],[1,2241175,378504],[10,93610,47],[1,2619726,864596],[10,93657,47],[1,3484369,559420],[10,93704,47],[1,4043836,233240],[10,93751,47],[1,4277123,420372],[10,93798,47],[1,4697542,801576],[10,93845,47],[1,5499165,841744],[10,93892,47],[1,6340956,988408],[10,93939,47],[1,7329411,889640],[10,93986,48],[1,8219099,516740],[10,94034,48],[1,8735887,190008],[10,94082,47],[1,8925942,135124],[10,94129,47],[1,9061113,68020],[10,94176,47],[1,9129180,364548],[10,94223,47],[1,9493775,470012],[10,94270,47],[1,9963834,219436],[10,94317,47],[1,10183317,374396],[10,94364,47],[1,10557760,617444],[10,94411,47],[1,11175251,675440],[10,94458,47],[1,11850738,504492],[10,94505,47],[1,12355277,653832],[10,94552,48],[1,13009157,337592],[10,94600,48],[1,13346797,152344],[10,94648,47],[1,13499188,141772],[10,94695,47],[1,13641007,99648],[10,94742,47],[1,13740702,100168],[10,94789,47],[1,13840917,503576],[10,94836,47],[1,14344540,652884],[10,94883,47],[1,14997471,137492],[10,94930,47],[1,15135010,522832],[10,94977,47],[1,15657889,414452],[10,95024,47],[1,16072388,233580],[10,95071,47],[1,16306015,281724],[10,95118,48],[1,16587787,637676],[10,95166,48],[1,17225511,282380],[10,95214,47],[1,17507938,79448],[10,95261,47],[1,17587433,63264],[10,95308,47],[1,17650744,71564],[10,95355,47],[1,17722355,438836],[10,95402,47],[1,18161238,186656],[10,95449,47],[1,18347941,175768],[10,95496,47],[1,18523756,241900],[10,95543,47],[1,18765703,187776],[10,95590,47],[1,18953526,147320],[10,95637,47],[1,19100893,138140],[10,95684,48],[1,19239081,304716],[10,95732,48],[1,19543845,247200],[10,95780,47],[1,19791092,276380],[10,95827,47],[1,20067519,372412],[10,95874,47],[1,20439978,363704],[10,95921,47],[1,20803729,167791],[2,0,350353],[10,95968,47],[2,350400,328464],[10,96015,47],[2,678911,380228],[10,96062,47],[2,1059186,327088],[10,96109,47],[2,1386321,340868],[10,96156,47],[2,1727236,388084],[10,96203,47],[2,2115367,300108],[10,96250,48],[2,2415523,382800],[10,96298,48],[2,2798371,569004],[10,96346,3382],[2,3370757,4673900],[10,99728,6340],[2,8050997,588292],[10,106068,11056],[2,8650345,301232],[10,117124,8037],[2,8959614,86040],[10,125161,7160],[2,9052814,1517300],[10,132321,6306],[2,10576420,1364412],[10,138627,21291],[2,11962123,395556],[10,159918,57197],[2,12414876,1135032],[10,217115,13591],[2,13563499,350144],[10,230706,3044],[2,13916687,145416],[10,233750,773],[2,14062876,349108],[10,234523,9177],[2,14421161,790376],[10,243700,6673],[2,15218210,1297308],[10,250373,5055],[2,16520573,34932],[10,255428,12174],[3,0,1266212],[10,267602,5142],[4,0,729296],[10,272744,7123],[5,0,1992868],[10,279867,9266],[6,0,801204],[10,289133,7268],[7,0,2091636],[10,296401,7033],[8,0,313132],[10,303434,2791],[9,0,3660568],[10,306225,9193]];             // [nomor berkas, awal, panjang] penyusun app.html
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
