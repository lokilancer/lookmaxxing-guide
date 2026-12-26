const CACHE = 'lookmaxx-v1';
const ASSETS = [
  './', './index.html',
  './assets/css/style.css',
  './assets/js/app.js', './assets/js/animations.js',
  './assets/js/progress.js', './assets/js/pwa.js',
  './assets/js/streak.js', './assets/js/theme.js', './assets/js/share.js',
  './assets/svg/posture.svg',
  './assets/svg/face-shapes.svg',
  './assets/svg/color-wheel.svg',
  './assets/svg/exercise-squat.svg',
  './assets/svg/exercise-pushup.svg',
  './assets/svg/exercise-plank.svg',
  './assets/svg/exercise-deadlift.svg',
  './assets/svg/exercise-row.svg',
  './assets/svg/exercise-ohp.svg',
  './assets/svg/exercise-pullup.svg',
  './assets/icons/icon.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
