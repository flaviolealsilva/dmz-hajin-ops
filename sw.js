// Service worker: deixa o app abrir offline. Mude VERSION a cada release.
const VERSION = 'dmz-hajin-ops-v3';
const SHELL = ['./', 'index.html', 'data.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Sincronização com o Apps Script sempre vai para a rede.
  // Sincronização (Google) e mapa oficial (Activision) vão direto para a rede.
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // App: rede primeiro (pega atualizações), cache se estiver offline.
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && url.origin === location.origin) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(m => m || caches.match('index.html')))
  );
});
