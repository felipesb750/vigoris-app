// Vigoris – guarda só a "casca" do app (ícone e tela de entrada). Os treinos vêm sempre da internet.
const CACHE = 'vigoris-casca-4';
const ARQUIVOS = ['./', './index.html', './aluno/', './prof/', './shell.js', './shell.css', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png', './manifest-prof.webmanifest', './prof-apple-touch-icon.png', './prof-icon-192.png', './prof-icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // a página do Google não passa por aqui
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
