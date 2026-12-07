/* Service worker : le jeu marche meme sans reseau */
const CACHE = 'jeu-65cbc1868b21fa439954a0e4265317e033a6ba45f56e9c1c5fbb2761d6a3c5aef5b3a30ba428bfac98b5140034e9a4aebba2347caa4d37c27828fe33f5cb19c9e6129e86733960837e7fefff55942c4865690764057b3565b5219c8ac754626d9101ee2466756fabfe6ed89fd91f743014caf35d774e5667e1f9bfb60bf002d64dc48a7ec60806c1f84698e533b4c492d3316c6ff735fc401ed26b3284b24c07d3048ee0869df4184833efc1d3031ef3d682640c98765dad9aeac8856eb95efa7f75ade2ced32b88586e5ad15d41948ee67f944d1b8cb619bd4e35a2673cfe78caf75fb10fb64de92636155c763567975bdf7fab817ca28168e34a52dee8f7711b39f54c47b360acfbc782cdebe8b1eb8783718de081db7ceab36eb788151c3adcea61d3791c5c0e354704e0b72bec0396b65b98fc669571925fb1323bc919420a0d';
const FILES = [
  "README.md",
  "data/avatar_joueur.svg",
  "data/bobby.jpg",
  "data/bobby_bravo.gif",
  "data/bobby_tete.png",
  "data/courses.json",
  "data/courses/barbaroux/elev_1.png",
  "data/courses/barbaroux/elev_10.png",
  "data/courses/barbaroux/elev_11.png",
  "data/courses/barbaroux/elev_12.png",
  "data/courses/barbaroux/elev_13.png",
  "data/courses/barbaroux/elev_14.png",
  "data/courses/barbaroux/elev_15.png",
  "data/courses/barbaroux/elev_16.png",
  "data/courses/barbaroux/elev_17.png",
  "data/courses/barbaroux/elev_18.png",
  "data/courses/barbaroux/elev_2.png",
  "data/courses/barbaroux/elev_3.png",
  "data/courses/barbaroux/elev_4.png",
  "data/courses/barbaroux/elev_5.png",
  "data/courses/barbaroux/elev_6.png",
  "data/courses/barbaroux/elev_7.png",
  "data/courses/barbaroux/elev_8.png",
  "data/courses/barbaroux/elev_9.png",
  "data/courses/barbaroux/hole_1.jpg",
  "data/courses/barbaroux/hole_1.json",
  "data/courses/barbaroux/hole_10.jpg",
  "data/courses/barbaroux/hole_10.json",
  "data/courses/barbaroux/hole_11.jpg",
  "data/courses/barbaroux/hole_11.json",
  "data/courses/barbaroux/hole_12.jpg",
  "data/courses/barbaroux/hole_12.json",
  "data/courses/barbaroux/hole_13.jpg",
  "data/courses/barbaroux/hole_13.json",
  "data/courses/barbaroux/hole_14.jpg",
  "data/courses/barbaroux/hole_14.json",
  "data/courses/barbaroux/hole_15.jpg",
  "data/courses/barbaroux/hole_15.json",
  "data/courses/barbaroux/hole_16.jpg",
  "data/courses/barbaroux/hole_16.json",
  "data/courses/barbaroux/hole_17.jpg",
  "data/courses/barbaroux/hole_17.json",
  "data/courses/barbaroux/hole_18.jpg",
  "data/courses/barbaroux/hole_18.json",
  "data/courses/barbaroux/hole_2.jpg",
  "data/courses/barbaroux/hole_2.json",
  "data/courses/barbaroux/hole_3.jpg",
  "data/courses/barbaroux/hole_3.json",
  "data/courses/barbaroux/hole_4.jpg",
  "data/courses/barbaroux/hole_4.json",
  "data/courses/barbaroux/hole_5.jpg",
  "data/courses/barbaroux/hole_5.json",
  "data/courses/barbaroux/hole_6.jpg",
  "data/courses/barbaroux/hole_6.json",
  "data/courses/barbaroux/hole_7.jpg",
  "data/courses/barbaroux/hole_7.json",
  "data/courses/barbaroux/hole_8.jpg",
  "data/courses/barbaroux/hole_8.json",
  "data/courses/barbaroux/hole_9.jpg",
  "data/courses/barbaroux/hole_9.json",
  "data/courses/barbaroux/lie_1.png",
  "data/courses/barbaroux/lie_10.png",
  "data/courses/barbaroux/lie_11.png",
  "data/courses/barbaroux/lie_12.png",
  "data/courses/barbaroux/lie_13.png",
  "data/courses/barbaroux/lie_14.png",
  "data/courses/barbaroux/lie_15.png",
  "data/courses/barbaroux/lie_16.png",
  "data/courses/barbaroux/lie_17.png",
  "data/courses/barbaroux/lie_18.png",
  "data/courses/barbaroux/lie_2.png",
  "data/courses/barbaroux/lie_3.png",
  "data/courses/barbaroux/lie_4.png",
  "data/courses/barbaroux/lie_5.png",
  "data/courses/barbaroux/lie_6.png",
  "data/courses/barbaroux/lie_7.png",
  "data/courses/barbaroux/lie_8.png",
  "data/courses/barbaroux/lie_9.png",
  "data/courses/saint-endreol/elev_1.png",
  "data/courses/saint-endreol/elev_10.png",
  "data/courses/saint-endreol/elev_11.png",
  "data/courses/saint-endreol/elev_12.png",
  "data/courses/saint-endreol/elev_13.png",
  "data/courses/saint-endreol/elev_14.png",
  "data/courses/saint-endreol/elev_15.png",
  "data/courses/saint-endreol/elev_16.png",
  "data/courses/saint-endreol/elev_17.png",
  "data/courses/saint-endreol/elev_18.png",
  "data/courses/saint-endreol/elev_2.png",
  "data/courses/saint-endreol/elev_3.png",
  "data/courses/saint-endreol/elev_4.png",
  "data/courses/saint-endreol/elev_5.png",
  "data/courses/saint-endreol/elev_6.png",
  "data/courses/saint-endreol/elev_7.png",
  "data/courses/saint-endreol/elev_8.png",
  "data/courses/saint-endreol/elev_9.png",
  "data/courses/saint-endreol/hole_1.jpg",
  "data/courses/saint-endreol/hole_1.json",
  "data/courses/saint-endreol/hole_10.jpg",
  "data/courses/saint-endreol/hole_10.json",
  "data/courses/saint-endreol/hole_11.jpg",
  "data/courses/saint-endreol/hole_11.json",
  "data/courses/saint-endreol/hole_12.jpg",
  "data/courses/saint-endreol/hole_12.json",
  "data/courses/saint-endreol/hole_13.jpg",
  "data/courses/saint-endreol/hole_13.json",
  "data/courses/saint-endreol/hole_14.jpg",
  "data/courses/saint-endreol/hole_14.json",
  "data/courses/saint-endreol/hole_15.jpg",
  "data/courses/saint-endreol/hole_15.json",
  "data/courses/saint-endreol/hole_16.jpg",
  "data/courses/saint-endreol/hole_16.json",
  "data/courses/saint-endreol/hole_17.jpg",
  "data/courses/saint-endreol/hole_17.json",
  "data/courses/saint-endreol/hole_18.jpg",
  "data/courses/saint-endreol/hole_18.json",
  "data/courses/saint-endreol/hole_2.jpg",
  "data/courses/saint-endreol/hole_2.json",
  "data/courses/saint-endreol/hole_3.jpg",
  "data/courses/saint-endreol/hole_3.json",
  "data/courses/saint-endreol/hole_4.jpg",
  "data/courses/saint-endreol/hole_4.json",
  "data/courses/saint-endreol/hole_5.jpg",
  "data/courses/saint-endreol/hole_5.json",
  "data/courses/saint-endreol/hole_6.jpg",
  "data/courses/saint-endreol/hole_6.json",
  "data/courses/saint-endreol/hole_7.jpg",
  "data/courses/saint-endreol/hole_7.json",
  "data/courses/saint-endreol/hole_8.jpg",
  "data/courses/saint-endreol/hole_8.json",
  "data/courses/saint-endreol/hole_9.jpg",
  "data/courses/saint-endreol/hole_9.json",
  "data/courses/saint-endreol/lie_1.png",
  "data/courses/saint-endreol/lie_10.png",
  "data/courses/saint-endreol/lie_11.png",
  "data/courses/saint-endreol/lie_12.png",
  "data/courses/saint-endreol/lie_13.png",
  "data/courses/saint-endreol/lie_14.png",
  "data/courses/saint-endreol/lie_15.png",
  "data/courses/saint-endreol/lie_16.png",
  "data/courses/saint-endreol/lie_17.png",
  "data/courses/saint-endreol/lie_18.png",
  "data/courses/saint-endreol/lie_2.png",
  "data/courses/saint-endreol/lie_3.png",
  "data/courses/saint-endreol/lie_4.png",
  "data/courses/saint-endreol/lie_5.png",
  "data/courses/saint-endreol/lie_6.png",
  "data/courses/saint-endreol/lie_7.png",
  "data/courses/saint-endreol/lie_8.png",
  "data/courses/saint-endreol/lie_9.png",
  "data/logo.jpg",
  "favicon.png",
  "game.js",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "index.html",
  "pwa-install.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = e.request.mode === 'navigate';
  if (isPage) {
    // une page : on prend la version en ligne, le cache seulement hors reseau
    e.respondWith(
      fetch(e.request).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((h) => h || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match('index.html'));
    })
  );
});
