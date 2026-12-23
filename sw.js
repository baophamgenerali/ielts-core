const CACHE_NAME = 'ielts-core-v26-cleanprompts';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './styles.css?v=25',
  './data.js?v=25',
  './vocab-pack.js?v=25',
  './visuals.js?v=25',
  './pedagogy.js?v=25',
  './curriculum-42.js?v=25',
  './deck-42.js?v=25',
  './live-api.js?v=25',
  './db.js?v=25',
  './rubric-engine.js?v=25',
  './app.js?v=25',
  './core-pdf-v26.js?v=26',
  './data/ielts_31_lessons.json?v=26',
  './data/core_pdf_lessons.json',
  './data/core_pdf_lessons.json?v=25',
  './data/ielts_curriculum_42.json',
  './data/ielts_exercise_bank.json?v=26',
  './manifest.json',
  './icon-192.png',
  './images/charts/spreads_1981_2007.png?v=25',
  './images/charts/fastfood_1975_2000.jpg?v=25',
  './images/charts/spending_1968_2018.png?v=25',
  './images/charts/land_degradation_pie.png?v=25',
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
      .then(async (cache) => {
        await Promise.allSettled(
          ASSETS.map(async (url) => {
            const resp = await fetch(new Request(url, { cache: 'reload' }));
            if (resp && resp.ok) {
              await cache.put(url, resp);
            }
          })
        );
        await Promise.allSettled(CDN_LIBS.map((u) => cache.add(u)));
      })
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  let reqUrl;
  try {
    reqUrl = new URL(e.request.url);
  } catch (_) {
    return;
  }

  // Never cache live external API calls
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

  // Same-origin: True Network-First bypassing HTTP disk cache so GitHub Pages updates appear immediately
  if (reqUrl.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then((resp) => {
          if (resp && resp.ok && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy)).catch(() => {});
          }
          return resp;
        })
        .catch(() =>
          caches.match(e.request)
            .then((cached) => cached || caches.match(reqUrl.pathname))
            .then((cached) => cached || caches.match('./index.html'))
        )
    );
  }
});
