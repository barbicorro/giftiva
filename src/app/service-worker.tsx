"use client";

import { useEffect } from "react";

/** Activa `public/sw.js`, que muestra una pantalla propia sin conexión. */
export function ServiceWorker() {
  useEffect(() => {
    // Los navegadores no lo ofrecen sin HTTPS ni en algunos modos privados.
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .catch(console.error);
  }, []);

  return null;
}
