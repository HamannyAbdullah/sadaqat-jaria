// ========================================================
// صدقات جارية - Service Worker لضمان العمل أوفلاين وحفظ التلاوات
// ========================================================

const SHELL_CACHE = 'sadaqa-shell-v1';
const AUDIO_CACHE = 'sadaqa-reciters-offline-v1';

const PRECACHE_ASSETS = [
  '/',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/images/official-logo.png',
  '/images/memorial-quran-roses.jpg',
  '/audio/fatiha-alfaqi.mp3',
  '/audio/dua-deceased.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn('Pre-cache partial warning:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== SHELL_CACHE && key !== AUDIO_CACHE) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  // 1. التعامل مع الملفات الصوتية (.mp3)
  if (event.request.url.includes('.mp3') || event.request.destination === 'audio') {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);
        if (cachedResponse) {
          return cachedResponse;
        }

        try {
          const networkResponse = await fetch(event.request);
          if (networkResponse.ok || networkResponse.type === 'opaque') {
            cache.put(event.request, networkResponse.clone()).catch(() => {});
          }
          return networkResponse;
        } catch (error) {
          // محاولة العثور على بديل محلي لسورة الفاتحة إن كان الطلب لها
          if (event.request.url.includes('001.mp3') || event.request.url.includes('fatiha')) {
            const fallback = await caches.match('/audio/fatiha-alfaqi.mp3');
            if (fallback) return fallback;
          }
          throw error;
        }
      })
    );
    return;
  }

  // 2. طلبات الصفحات الثابتة والـ PWA Shell
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request).then((response) => {
          return response;
        }).catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('/');
          }
        })
      );
    })
  );
});
