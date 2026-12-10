
const NAMA_CACHE = 'kantin-kvks-v2';

const ASET_CACHE = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './manifest.json',
  './img/logo.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// Simpan fail ke dalam cache semasa pemasangan
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(NAMA_CACHE).then((cache) => cache.addAll(ASET_CACHE))
  );
});

// Padam cache lama
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name.startsWith('kantin-kvks-') && name !== NAMA_CACHE)
          .map((name) => caches.delete(name))
      )
    )
  );
});

// Paparkan fail dari cache apabila tiada internet
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
