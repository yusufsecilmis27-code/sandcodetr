// Stock Stack mobil: yalnızca uygulama dosyalarını önbelleğe alır. Sunucu verisi asla önbelleğe alınmaz.
const SURUM = 'stockstack-mobil-5';
const DOSYALAR = ['./', 'index.html', 'app.css', 'app.js', 'config.js', 'manifest.webmanifest',
  'img/simge-192.png', 'img/simge-512.png', 'img/simge-180.png', 'img/giris-hali.jpg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SURUM).then((c) => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== SURUM).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Önce ağ, olmazsa önbellek: güncellemeler hemen gelir, kısa kesintide sayfa yine açılır.
  e.respondWith(fetch(e.request)
    .then((res) => {
      if (res.ok) { const kopya = res.clone(); caches.open(SURUM).then((c) => c.put(e.request, kopya)); }
      return res;
    })
    .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});
