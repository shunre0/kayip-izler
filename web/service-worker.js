// Oyunun internetsiz açılmasını sağlar. SURUM ve DOSYALAR derlemede (scripts/build-web.mjs) doldurulur:
// herhangi bir dosya değişince sürüm değişir, yeni dosyalar topluca iner, eski kopya silinir.
const SURUM = '__SURUM__';
const DOSYALAR = [/*__DOSYALAR__*/];
// Karakter modelleri kurulumda inmez: ilk görüldüklerinde, ana ekrana eklenen oyunda ise açılınca sırayla saklanır (pwa.js ister)
const MODELLER = {/*__MODELLER__*/};
const OYUN = 'ki-oyun-' + SURUM, SES = 'ki-ses', YAZI = 'ki-yazi', MODEL = 'ki-model';

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(OYUN);
    await c.addAll(DOSYALAR.map(f => new Request(f, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('ki-oyun-') && k !== OYUN) await caches.delete(k);
    const c = await caches.open(MODEL), gerek = new Set(Object.keys(MODELLER).map(modelAdi));
    for (const r of await c.keys()) if (!gerek.has(r.url)) await c.delete(r);
    await self.clients.claim();
  })());
});

// Safari ve Chrome ses dosyasını parça parça ister (Range); önbellekteki tam dosyadan istenen parçayı ver
async function parca(req, res) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m) return res;
  const buf = await res.arrayBuffer(), a = +m[1], b = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  if (a >= buf.byteLength) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + buf.byteLength } });
  return new Response(buf.slice(a, b + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': String(b - a + 1), 'Content-Range': `bytes ${a}-${b}/${buf.byteLength}` } });
}
async function ses(req) {
  const c = await caches.open(SES);
  let r = await c.match(req.url);
  if (!r) {
    r = await fetch(req.url);          // Range başlığı olmadan, dosyanın tamamı
    if (r.status !== 200) return r;
    await c.put(req.url, r.clone()).catch(() => {});   // yer kalmadıysa ses yine çalar, sadece saklanmaz
  }
  return parca(req, r);
}
const modelAdi = f => new URL(f + '?v=' + MODELLER[f], self.location).href;
async function model(f) {
  const c = await caches.open(MODEL), ad = modelAdi(f), eski = await c.match(ad);
  if (eski) return eski;
  const r = await fetch(ad);
  if (r.ok) await c.put(ad, r.clone()).catch(() => {});   // yer kalmadıysa yine oynanır, sadece saklanmaz
  return r;
}
self.addEventListener('message', e => {
  if (e.data === 'modeller') e.waitUntil((async () => { for (const f of Object.keys(MODELLER)) await model(f).catch(() => {}); })());
});
async function yazi(req) {
  const c = await caches.open(YAZI), eski = await c.match(req);
  if (eski) return eski;
  const r = await fetch(req);
  if (r.ok) c.put(req, r.clone()).catch(() => {});
  return r;
}

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url), kok = new URL('./', self.location);
  if (u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') { e.respondWith(yazi(req)); return; }
  if (u.origin !== kok.origin || !u.pathname.startsWith(kok.pathname)) return;
  const yol = u.pathname.slice(kok.pathname.length);
  if (yol.startsWith('voice/') && yol.endsWith('.mp3')) { e.respondWith(ses(req)); return; }
  if (MODELLER[yol]) { e.respondWith(model(yol)); return; }
  const ad = yol === '' ? 'index.html' : yol;
  if (!DOSYALAR.includes(ad)) return;   // indirme sayfası gibi oyun dışı sayfalar doğrudan internetten
  e.respondWith((async () => (await (await caches.open(OYUN)).match(new URL(ad, kok).href)) || fetch(req))());
});
