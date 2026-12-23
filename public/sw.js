/*
 * Solo muestra una pantalla propia cuando no hay conexión. No guarda páginas,
 * datos ni fotos: dependen de la sesión, y quedarían en el teléfono después de
 * salir.
 */

// Cambiá el número al editar offline.html, para que se vuelva a descargar.
const CACHE = "offline-v1";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(saveOfflinePage());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(activate());
});

self.addEventListener("fetch", (event) => {
  const { mode, method } = event.request;
  if (mode === "navigate" && method === "GET") {
    event.respondWith(openPage(event));
  }
});

async function saveOfflinePage() {
  const cache = await caches.open(CACHE);
  await cache.add(new Request(OFFLINE_URL, { cache: "reload" }));
  await self.skipWaiting();
}

async function activate() {
  const names = await caches.keys();
  const old = names.filter((name) => name !== CACHE);
  await Promise.all(old.map((name) => caches.delete(name)));
  // La página se pide sin esperar a que arranque este archivo.
  await self.registration.navigationPreload?.enable();
}

async function openPage(event) {
  try {
    return (await event.preloadResponse) ?? (await fetch(event.request));
  } catch {
    return (await caches.match(OFFLINE_URL)) ?? Response.error();
  }
}
