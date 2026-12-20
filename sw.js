
/*
 * Stella Sound – isolated GitHub Pages service worker.
 * Repository: 0MrCrazy0/stella-game
 *
 * Offline caching and automatic update support.
 * Bump VERSION when releasing an update.
 */

const BASE = '/stella-game/';
const VERSION = '1.2.1';
const CACHE = 'stella-sound-' + VERSION;

const ASSETS = [
  '',
  'index.html',
  'styles.css',
  'js/dsp.js',
  'js/presets.js',
  'js/engine.js',
  'js/app.js',
  'manifest.json',

  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-192.png',
  'icons/maskable-512.png',
  'icons/favicon-32.png',
  'icons/apple-touch-icon.png',

  'icons/splash/splash-1290x2796.png',
  'icons/splash/splash-1668x2388.png',
  'icons/splash/splash-1170x2532.png',
  'icons/splash/splash-828x1792.png',
  'icons/splash/splash-1620x2160.png',
  'icons/splash/splash-1125x2436.png',
  'icons/splash/splash-2048x2732.png',
  'icons/splash/splash-1640x2360.png',
  'icons/splash/splash-1242x2688.png',
  'icons/splash/splash-750x1334.png',
  'icons/splash/splash-1179x2556.png'
];

const assetURL = (path) =>
  new URL(BASE + path, self.location.origin).href;

const inScope = (url) =>
  url.origin === self.location.origin &&
  url.pathname.startsWith(BASE);

// INSTALL
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then(async (cache) => {
        for (const asset of ASSETS) {
          const url = assetURL(asset);

          const response = await fetch(
            new Request(url, { cache: 'reload' })
          );

          if (!response.ok) {
            throw new Error(
              'Stella Sound asset failed to load: ' + url
            );
          }

          await cache.put(url, response);
        }
      })
      .then(() => self.skipWaiting())
  );
});

// ACTIVATE
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith('stella-sound-') &&
                key !== CACHE
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// FETCH
self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (!inScope(url)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);

      // Exact cache match first.
      const cached = await cache.match(request);

      if (cached) return cached;

      try {
        const response = await fetch(request);

        if (response.ok && response.type === 'basic') {
          await cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        // Offline navigation fallback.
        if (request.mode === 'navigate') {
          const fallback = await cache.match(
            assetURL('index.html')
          );

          if (fallback) return fallback;
        }

        return Response.error();
      }
    })()
  );
});

