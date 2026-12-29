// ShopenBach — офлайн-режим. Всё приложение лежит в кэше; при сети берём свежую версию.
const VERSION = 'shopenbach-v1';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'fonts/fonts.css',
  'fonts/inter-normal-latin.woff2',
  'fonts/inter-normal-latin-ext.woff2',
  'fonts/inter-normal-cyrillic.woff2',
  'fonts/inter-normal-cyrillic-ext.woff2',
  'fonts/instrument-serif-normal-latin.woff2',
  'fonts/instrument-serif-normal-latin-ext.woff2',
  'fonts/instrument-serif-italic-latin.woff2',
  'fonts/instrument-serif-italic-latin-ext.woff2',
  'js/app.js',
  'js/abc.js',
  'js/songs.js',
  'vendor/abcjs-basic-min.js',
  'favicon.svg',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Сначала сеть (не дольше 3 секунд), иначе — кэш. Удачный ответ из сети обновляет кэш.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const fromNet = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    });
    fromNet.catch(() => {});
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000));
    try {
      const res = await Promise.race([fromNet, timeout]);
      if (res) return res;
    } catch (e) { /* нет сети */ }
    const cached = await cache.match(req, { ignoreSearch: true }) ||
      (req.mode === 'navigate' ? await cache.match('index.html') : null);
    if (cached) return cached;
    return fromNet;
  })());
});
