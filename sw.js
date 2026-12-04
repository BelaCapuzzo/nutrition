// Offline cache. Bump VERSION on every release so phones pick up the new files.
const VERSION = 'bela-studies-2026-12-04b';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'calc.js', 'asl.js', 'data/asl.js', 'asl/hands/A.svg', 'asl/hands/B.svg', 'asl/hands/C.svg', 'asl/hands/D.svg', 'asl/hands/E.svg', 'asl/hands/F.svg', 'asl/hands/G.svg', 'asl/hands/H.svg', 'asl/hands/I.svg', 'asl/hands/J.svg', 'asl/hands/K.svg', 'asl/hands/L.svg', 'asl/hands/M.svg', 'asl/hands/N.svg', 'asl/hands/O.svg', 'asl/hands/P.svg', 'asl/hands/Q.svg', 'asl/hands/R.svg', 'asl/hands/S.svg', 'asl/hands/T.svg', 'asl/hands/U.svg', 'asl/hands/V.svg', 'asl/hands/W.svg', 'asl/hands/X.svg', 'asl/hands/Y.svg', 'asl/hands/Z.svg', 'data/glossary.js', 'data/glossary2.js', 'data/nutrition.js', 'data/nutrition-learn.js', 'data/biology.js', 'data/chemistry.js', 'data/psychology.js', 'data/vlib.js', 'data/bio-quiz1.js', 'data/bio-quiz2.js', 'data/nut-quiz.js', 'data/chem-quiz.js', 'data/psych-quiz.js', 'data/videos.js', 'data/videos-bio.js', 'data/vscenes.js', 'data/vproc.js', 'data/videos-nut.js', 'data/videos-chem.js', 'data/videos-psy.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (so updates show up), cache as a fallback (so it works offline).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html')))
  );
});
