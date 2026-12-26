const CACHE_NAME = 'lookmaxxing-guide-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/css/style.css',
  './assets/js/app.js',
  './assets/js/animations.js',
  './assets/js/progress.js',
  './assets/js/pwa.js',
  './assets/js/share.js',
  './assets/js/streak.js',
  './assets/js/theme.js',
  './assets/svg/posture.svg',
  './assets/svg/face-shapes.svg',
  './assets/svg/color-wheel.svg',
  './assets/svg/exercise-strength.svg',
  './assets/svg/exercise-mobility.svg',
  './assets/svg/exercise-walk.svg',
  './docs/01-skin-and-grooming.md',
  './docs/02-hair-and-facial-hair.md',
  './docs/03-style-and-fit.md',
  './docs/04-posture-and-presence.md',
  './docs/05-fitness-and-movement.md',
  './docs/06-sleep-and-recovery.md',
  './docs/07-nutrition-and-hydration.md',
  './docs/08-confidence-and-social.md',
  './docs/09-safety-and-starting-small.md'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
  )));
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
    }
    return response;
  })));
});
