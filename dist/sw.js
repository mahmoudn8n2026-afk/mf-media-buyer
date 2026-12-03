const CACHE_VERSION = "mf-media-buyer-v3-1796328881906";
const PRECACHE_URLS = [
  "./",
  "./assets/index-DL68h0hn.css",
  "./assets/index-IV4q1Kug.js",
  "./fonts/cairo-1.woff2",
  "./fonts/cairo-2.woff2",
  "./fonts/cairo-3.woff2",
  "./fonts/cairo-4.woff2",
  "./fonts/cairo-5.woff2",
  "./fonts/cairo-6.woff2",
  "./fonts/cairo-7.woff2",
  "./fonts/cairo-8.woff2",
  "./fonts/cairo-9.woff2",
  "./fonts/fonts.css",
  "./fonts/ibm-plex-sans-arabic-10.woff2",
  "./fonts/ibm-plex-sans-arabic-11.woff2",
  "./fonts/ibm-plex-sans-arabic-12.woff2",
  "./fonts/ibm-plex-sans-arabic-13.woff2",
  "./fonts/ibm-plex-sans-arabic-14.woff2",
  "./fonts/ibm-plex-sans-arabic-15.woff2",
  "./fonts/ibm-plex-sans-arabic-16.woff2",
  "./fonts/ibm-plex-sans-arabic-17.woff2",
  "./fonts/ibm-plex-sans-arabic-18.woff2",
  "./fonts/ibm-plex-sans-arabic-19.woff2",
  "./fonts/ibm-plex-sans-arabic-20.woff2",
  "./fonts/ibm-plex-sans-arabic-21.woff2",
  "./fonts/ibm-plex-sans-arabic-22.woff2",
  "./fonts/ibm-plex-sans-arabic-23.woff2",
  "./fonts/ibm-plex-sans-arabic-24.woff2",
  "./fonts/ibm-plex-sans-arabic-25.woff2",
  "./fonts/plus-jakarta-sans-26.woff2",
  "./fonts/plus-jakarta-sans-27.woff2",
  "./fonts/plus-jakarta-sans-28.woff2",
  "./fonts/plus-jakarta-sans-29.woff2",
  "./fonts/plus-jakarta-sans-30.woff2",
  "./fonts/plus-jakarta-sans-31.woff2",
  "./fonts/plus-jakarta-sans-32.woff2",
  "./fonts/plus-jakarta-sans-33.woff2",
  "./fonts/plus-jakarta-sans-34.woff2",
  "./fonts/plus-jakarta-sans-35.woff2",
  "./fonts/plus-jakarta-sans-36.woff2",
  "./fonts/plus-jakarta-sans-37.woff2",
  "./icon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/og-image.png",
  "./index.html",
  "./manifest.webmanifest",
  "./offline.html"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: serve cached index.html or offline fallback seamlessly
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(async () => {
          const cachedIndex = await caches.match('./index.html');
          return cachedIndex || caches.match('./offline.html');
        })
    );
    return;
  }

  // Stale-while-revalidate for local assets (JS, CSS, fonts, icons, JSON)
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
