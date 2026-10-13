// Service Worker for Anuj Tutoring Session (ATS App)
const CACHE_NAME = 'ats-pwa-v1';

// Safe static app-shell assets
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/icon-maskable-192x192.png',
  '/icons/icon-maskable-512x512.png',
  '/icons/apple-touch-icon.png'
];

// Install: precache the static app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

// Activate: clean up old caches if versions change
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

// Helper: strictly check if a request touches Supabase or backend API
function isSensitiveOrApiRequest(url, request) {
  // Non-GET requests (POST, PUT, PATCH, DELETE)
  if (request.method !== 'GET') return true;

  // Supabase cloud hostname
  if (url.hostname.includes('supabase.co')) return true;

  // Supabase endpoints (auth, REST database, storage, realtime)
  if (
    url.pathname.includes('/auth/v1') ||
    url.pathname.includes('/rest/v1') ||
    url.pathname.includes('/storage/v1') ||
    url.pathname.includes('/realtime/v1')
  ) {
    return true;
  }

  return false;
}

// Fetch: safe handling for static app shell ONLY
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // 1. STRICT SECURITY GUARD:
  // Bypass all Supabase, authentication, API, non-GET, and non-HTTP requests.
  // These ALWAYS go directly to the network and are NEVER cached or intercepted.
  if (
    !url.protocol.startsWith('http') ||
    isSensitiveOrApiRequest(url, request)
  ) {
    return; // Pass through directly to network
  }

  // 2. Navigation requests (HTML pages / SPA routes):
  // Network-first with cached index.html fallback for offline resilience.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          return caches.match('/index.html').then((fallback) => fallback || caches.match('/'));
        })
    );
    return;
  }

  // 3. Static assets (JS, CSS, static images, icons, fonts):
  // Stale-While-Revalidate strategy for static resources.
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            networkResponse.type === 'basic'
          ) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
