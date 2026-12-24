/*
 * Solo muestra una pantalla propia cuando no hay conexión. No guarda páginas,
 * datos ni fotos: dependen de la sesión, y quedarían en el teléfono después de
 * salir.
 */

// Se ve sin red, así que no puede pedir ningún otro archivo.
const OFFLINE_PAGE = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#c2134f" />
    <title>Sin conexión | Regaloteca</title>
    <style>
      body {
        box-sizing: border-box;
        display: grid;
        place-content: center;
        justify-items: center;
        gap: 1rem;
        min-height: 100dvh;
        margin: 0;
        padding: 1.25rem;
        background: #c2134f;
        color: white;
        font: 1.125rem/1.5 system-ui, sans-serif;
        text-align: center;
      }
      h1,
      p {
        margin: 0;
      }
      h1 {
        font-size: 2rem;
        line-height: 1.2;
      }
      button {
        min-height: 3.5rem;
        margin-top: 0.5rem;
        padding: 0 1.5rem;
        border: 0;
        border-radius: 0.875rem;
        background: white;
        color: #2b1b52;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
      }
      button:focus-visible {
        outline: 3px solid white;
        outline-offset: 2px;
      }
    </style>
  </head>
  <body>
    <h1>Sin conexión</h1>
    <p>Cuando vuelva internet, Regaloteca se abre sola</p>
    <button type="button" onclick="location.reload()">Reintentar</button>
    <script>
      // El evento "online" avisa que hay red, no que el sitio ya responde.
      setInterval(async () => {
        const options = { method: "HEAD", cache: "no-store" };
        const response = await fetch("/sw.js", options).catch(() => null);
        if (response) location.reload();
      }, 3000);
    </script>
  </body>
</html>`;

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  // La página se pide sin esperar a que arranque este archivo.
  event.waitUntil(self.registration.navigationPreload?.enable());
});

self.addEventListener("fetch", (event) => {
  const { mode, method } = event.request;
  if (mode === "navigate" && method === "GET") {
    event.respondWith(openPage(event));
  }
});

async function openPage(event) {
  try {
    return (await event.preloadResponse) ?? (await fetch(event.request));
  } catch {
    return new Response(OFFLINE_PAGE, {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
}
