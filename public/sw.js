// Warraich Goods / Munshi PWA service worker
// Offline-first app shell. Never caches API or cross-origin responses.

// This list is filled at build time by scripts/prerender.tsx.
// Paths are relative to the service worker scope (works at / and /Warraichgoodstransportcompany/).
const PRECACHE_MANIFEST = ['index.html', 'favicon.ico', 'images/logo-nav.webp'];
const CACHE_NAME = 'warraichgoods-shell-v3';
const BASE = new URL('./', self.location.href).pathname;
const resolveUrl = (p) => `${BASE}${String(p).replace(/^\/+/, '')}`;
const SHELL_FALLBACK = resolveUrl('index.html');

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        PRECACHE_MANIFEST.map((p) =>
          cache.add(resolveUrl(p)).catch(() => undefined)
        )
      )
    ).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/@react-refresh') ||
    url.pathname.startsWith('/src/')
  ) {
    return;
  }
  // Do not cache Firebase/Firestore traffic.
  if (url.hostname.includes('firebase') || url.hostname.includes('googleapis')) return;

  // Navigations: network-first so fresh HTML is used when online, shell fallback offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(resolveUrl('index.html'), copy)).catch(() => undefined);
          return res;
        })
        .catch(async () => {
          const cachedShell = await caches.match(SHELL_FALLBACK);
          return cachedShell || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
        })
    );
    return;
  }

  // Static assets: cache-first, then network and cache best-effort.
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => undefined);
          }
          return res;
        })
        .catch(() => caches.match(SHELL_FALLBACK).then((r) => r || new Response('', { status: 503 })));
    })
  );
});
