const STORES = {"athlete-analysis-tracker-4a54bc5591bf":["models/pose_landmarker_heavy.task","wasm/vision_wasm_internal.js","wasm/vision_wasm_internal.wasm"],"athlete-analysis-app-a68fa65d3b1d":["./","assets/index-BMgFcDSG.js","assets/index-YgMfbPAD.css","assets/logo-kEUMHdTJ.png","icons/180.png","icons/192.png","icons/512.png","manifest.webmanifest"]};
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    for (const [name, files] of Object.entries(STORES)) {
      const store = await caches.open(name);
      for (const f of files) if (!(await store.match(f, { ignoreVary: true }))) await store.add(new Request(f, { cache: 'reload' }));
    }
  })());
});
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (/^athlete-analysis-/.test(name) && !(name in STORES)) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => (await caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true, ignoreVary: true })) ?? fetch(e.request))());
});
