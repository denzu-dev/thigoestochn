// ============================================================================
// Service Worker — THI goes to CHN (GitHub Pages & PWABuilder Ready)
// Menyimpan kerangka aplikasi secara offline & membiarkan panggilan AI API
// langsung melewati jaringan tanpa di-cache.
// ============================================================================

const CACHE_NAME = 'thi-chn-pwa-v1';

// Aset inti yang wajib dicache saat instalasi
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
];

// Aset ikon opsional (dicache satu per satu agar instalasi tetap sukses
// walaupun file PNG belum selesai diunggah ke repositori GitHub)
const OPTIONAL_ASSETS = [
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
];

// Instalasi Service Worker & pra-cache aset
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })))
      );
      await Promise.allSettled(
        OPTIONAL_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })))
      );
    }).then(() => self.skipWaiting())
  );
});

// Aktivasi & pembersihan cache versi lama
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
  );
});

// Dukungan tombol "Perbarui Cache" di menu Pengaturan aplikasi
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Strategi fetch:
// 1. Non-GET & lintas origin (API AI) -> langsung ke jaringan.
// 2. Navigasi halaman (HTML) -> Network-First dengan fallback ke cache index.html.
// 3. Aset statis satu origin (manifest, ikon) -> Stale-While-Revalidate.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/.well-known/')) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match('./index.html');
          if (cached) return cached;
          return (await caches.match('./')) || Response.error();
        })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
