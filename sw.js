/* ==========================================================================
   أكلي — sw.js
   الـ service worker بيحفظ كل ملفات التطبيق أول مرة، وبعد كده كل حاجة بتتقرأ
   من الكاش. معناها: التطبيق بيفتح وهو في وضع الطيران، من غير أي نت.

   لو غيّرت أي ملف: غيّر رقم CACHE تحت (akl-v1 → akl-v2) عشان التحديث ينزل.
   الملف ده لازم يترفع آخر ملف في نفس الـ commit.
   ========================================================================== */

const CACHE = 'akl-v1';

const FILES = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './manifest.json',
  './Cairo-800.woff2',
  './Tajawal-400.woff2',
  './Tajawal-700.woff2',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  // أي تنقل بين الشاشات بيرجع لـ index.html من الكاش
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then((hit) => hit || fetch(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        if (response && response.ok && new URL(request.url).origin === location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
