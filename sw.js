const CACHE_NAME = 'ielts-core-v5-live';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './vocab-pack.js',
  './visuals.js',
  './pedagogy.js',
  './live-api.js',
  './app.js',
  './manifest.json',
  './icon-192.png'
];

const EXTERNAL_API_HOSTS = [
  'api.dictionaryapi.dev',
  'api.datamuse.com',
  'api.mymemory.translated.net',
  'api.languagetool.org',
  'en.wikipedia.org',
  'cdn.jsdelivr.net'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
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

  // Never cache external API calls (or API errors) in Service Worker
  if (EXTERNAL_API_HOSTS.some((h) => reqUrl.hostname === h || reqUrl.hostname.endsWith('.' + h))) {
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
