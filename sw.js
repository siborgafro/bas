const C = 'bas-v2';
const F = ['./', './index.html', './manifest.webmanifest', './css/app.css', './css/figur.css',
  './js/veri.js', './js/pozlar.js', './js/figur.js', './js/kas.js', './js/app.js',
  './icons/icon.svg', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));

// Videolar: tam dosya bir kez indirilip önbelleğe alınır; Safari'nin Range isteklerine önbellekten 206 ile cevap verilir.
async function video(req) {
  const url = req.url.split('?')[0], cache = await caches.open(C);
  let tam = await cache.match(url);
  if (!tam) {
    try { const r = await fetch(url); if (r.status === 200) { await cache.put(url, r.clone()); tam = r; } else return r; }
    catch { return new Response('', { status: 504 }); }
  }
  const aralik = req.headers.get('range');
  if (!aralik) return tam;
  const blob = await tam.clone().blob(), m = /bytes=(\d*)-(\d*)/.exec(aralik);
  const bas = m && m[1] ? +m[1] : 0, son = m && m[2] ? +m[2] : blob.size - 1;
  return new Response(blob.slice(bas, son + 1), { status: 206, headers: {
    'Content-Type': 'video/mp4', 'Content-Range': `bytes ${bas}-${son}/${blob.size}`, 'Content-Length': String(son - bas + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/video\/[^/]+\.mp4$/.test(new URL(e.request.url).pathname)) return e.respondWith(video(e.request));
  // önce ağ (güncel sürüm), ağ yoksa önbellek: uygulama çevrimdışı da açılır
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.status === 200) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
