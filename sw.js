const CACHE_NAME = 'ielts-core-v17-tier3-plainvi';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './vocab-pack.js',
  './visuals.js',
  './pedagogy.js',
  './curriculum-42.js',
  './deck-42.js',
  './live-api.js',
  './db.js',
  './rubric-engine.js',
  './app.js',
  './data/ielts_curriculum_42.json',
  './manifest.json',
  './icon-192.png'
];

const CDN_LIBS = [
  'https://cdn.jsdelivr.net/npm/dexie@4/dist/dexie.min.js',
  'https://cdn.jsdelivr.net/npm/fuse.js@7/dist/fuse.min.js',
  'https://cdn.jsdelivr.net/npm/ts-fsrs@5/dist/index.umd.js',
  'https://cdn.jsdelivr.net/npm/wavesurfer.js@7/dist/wavesurfer.min.js',
  'https://cdn.jsdelivr.net/npm/diff@5/dist/diff.min.js',
  'https://cdn.jsdelivr.net/npm/chart.js@4/dist/chart.umd.min.js',
  'https://cdn.jsdelivr.net/npm/jspdf@2/dist/jspdf.umd.min.js'
];

const EXTERNAL_API_HOSTS = [
  'api.dictionaryapi.dev',
  'api.datamuse.com',
  'api.mymemory.translated.net',
  'api.languagetool.org',
  'en.wikipedia.org'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS).then(() => Promise.allSettled(CDN_LIBS.map((u) => cache.add(u)))))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  let reqUrl;
  try {
    reqUrl = new URL(e.request.url);
  } catch (_) {
    return;
  }

  // Never cache live API responses or errors in Service Worker
  if (EXTERNAL_API_HOSTS.some((h) => reqUrl.hostname === h || reqUrl.hostname.endsWith('.' + h))) {
    return;
  }

  // Cache-first for pinned CDN JS libraries so Dexie/Fuse/ts-fsrs work offline
  if (CDN_LIBS.includes(e.request.url)) {
    e.respondWith(
      caches.match(e.request).then((cached) => cached || fetch(e.request).then((resp) => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy)).catch(() => {});
        }
        return resp;
      }))
    );
    return;
  }

  // Same-origin: Network-First with Cache fallback so GitHub Pages updates appear immediately
  if (reqUrl.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request)
        .then((resp) => {
          if (resp && resp.ok && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy)).catch(() => {});
          }
          return resp;
        })
        .catch(() =>
          caches.match(e.request).then((cached) => cached || caches.match('./index.html'))
        )
    );
  }
});
