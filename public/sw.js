const CACHE_VERSION = "jurisverse-pwa-v3";
const CORE_SHELL_ASSETS = [
  "/",
  "/privacy",
  "/cases/maneka",
  "/cases/kesavananda",
  "/cases/ratlam",
  "/cases/vishaka",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/icons/apple-touch-icon.png",
  "/images/courtroom/supreme-court.jpg",
  "/images/courtroom/bench.jpg",
  "/images/courtroom/podium.jpg",
  "/images/courtroom/counsel.jpg",
  "/images/courtroom/state.jpg",
  "/images/courtroom/constitution.jpg",
  "/images/textures/ashoka-emblem.jpg",
  "/images/textures/mahogany-panel.jpg",
  "/images/textures/ambedkar-portrait.jpg",
  "/images/textures/gandhi-portrait.jpg",
  "/models/base_body_anim.glb",
  "/models/clothing_shirt.glb",
  "/models/clothing_trenchcoat.glb",
  "/models/clothing_jacket.glb",
  "/models/clothing_jeans.glb",
  "/models/clothing_dress.glb",
  "/models/clothing_shoes.glb",
  "/models/hair_short02.glb",
  "/models/hair_short04.glb",
  "/models/hair_ponytail01.glb",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await Promise.allSettled(
        CORE_SHELL_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => undefined)
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_VERSION)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: Network-first with cached fallback for offline study
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          return cached || caches.match("/");
        })
    );
    return;
  }

  // Static assets, GLB models, textures, images, JS/CSS: Cache-first with background refresh
  const isImmutableAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/models/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/icons/");

  if (isImmutableAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // Other same-origin GET requests: Network-first with cache fallback
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});

