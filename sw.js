const CACHE = "framegrab-v1";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(event.request);
        if (response.ok && !response.redirected) {
          event.waitUntil(cache.put("app-shell", response.clone()));
        }
        return response;
      } catch (error) {
        return (await cache.match("app-shell")) || Response.error();
      }
    })()
  );
});
