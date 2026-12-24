"use strict";
const PREFIX = "mosa-fast-pwa-";
const CACHE = PREFIX + "elevenlabs-93dfc4077178-study-controls-v3-privacy-v1-stable-audio-v1-vocab-shuffle-audio-order-v1";
const SHELL = ["./","./index.html","./styles.css?v=study-controls-v3","./app.js?v=vocab-shuffle-audio-order-v1","./grammar-data.js?v=grammar-v1","./grammar.js?v=grammar-v1","./mosa-vocab-reuse.js?v=stable-audio-v1","./audio-map.js?v=audio-93dfc4077178","./core.js?v=threads-v3","./course.js?v=privacy-v1","./chapters-32-41.js?v=privacy-v1","./chapters-42-51.js?v=privacy-v1","./chapters-52-60.js?v=privacy-v1","./coverage-01-10.js?v=privacy-v1","./coverage-11-30.js?v=privacy-v1","./coverage-31-60.js?v=privacy-v1","./chapters-61-64.js?v=privacy-v1","./pwa.js?v=threads-v3","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png"];
const scoped = url => url.origin === self.location.origin && url.href.startsWith(self.registration.scope);
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(asset=>new Request(new URL(asset,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== "GET" || !scoped(url) || request.headers.has("range")) return;
  if (request.mode === "navigate" || SHELL.some(asset => new URL(asset, self.registration.scope).href === url.href)) {
    event.respondWith(fetch(request,{cache:"no-cache"}).then(response => {
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)).catch(()=>{}));
      }
      return response;
    }).catch(async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") return await cache.match("./index.html") || Response.error();
      return Response.error();
    }));
  }
});
