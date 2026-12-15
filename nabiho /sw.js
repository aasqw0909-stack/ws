/* ================================================================
   نبنيهو - Service Worker
   يعمل هذا الملف فقط عند تقديم الموقع عبر https:// أو localhost
   ================================================================ */

const CACHE_NAME = 'nabniho-v1.1.0';
const RUNTIME_CACHE = 'nabniho-runtime-v1.1.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

/* ---------- التثبيت ---------- */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(CORE_ASSETS).catch(function (err) {
          console.warn('[SW] بعض الأصول لم تُخزَّن:', err);
        });
      })
      .then(function () { return self.skipWaiting(); })
  );
});

/* ---------- التنشيط + حذف الكاش القديم ---------- */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) {
          return k !== CACHE_NAME && k !== RUNTIME_CACHE;
        }).map(function (k) {
          return caches.delete(k);
        })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

/* ---------- استراتيجيات الجلب ---------- */
self.addEventListener('fetch', function (event) {
  const request = event.request;

  // تجاهل الطلبات غير GET
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // لا تتدخل في Firebase / Google APIs (تترك للشبكة مباشرة)
  if (url.hostname.includes('firebase') ||
      url.hostname.includes('googleapis.com') ||
      url.hostname.includes('gstatic.com') ||
      url.hostname.includes('firebaseio.com') ||
      url.hostname.includes('cloudfunctions.net')) {
    return;
  }

  // لا تتدخل في طلبات لا تنتمي لنطاقنا (صور خارجية، إلخ)
  if (url.origin !== self.location.origin) return;

  // استراتيجية Network First لصفحات HTML
  if (request.headers.get('accept') &&
      request.headers.get('accept').indexOf('text/html') !== -1) {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, clone);
          });
          return response;
        })
        .catch(function () {
          return caches.match(request).then(function (cached) {
            return cached || caches.match('./index.html');
          });
        })
    );
    return;
  }

  // استراتيجية Cache First للباقي
  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (!response || response.status !== 200 || response.type === 'opaque') {
          return response;
        }
        const clone = response.clone();
        caches.open(RUNTIME_CACHE).then(function (cache) {
          cache.put(request, clone);
        });
        return response;
      });
    })
  );
});

/* ---------- التعامل مع رسائل من الصفحة ---------- */
self.addEventListener('message', function (event) {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data.type === 'CLEAR_CACHE') {
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    });
  }
});