"use client";

import { useSearchParams } from "next/navigation";

/** Dónde se abrió. Al guardar, Next reescribe la entrada y le borra la marca. */
let openedAt: string | null = null;

function open(param: string) {
  // Marca la entrada del historial que agregó la hoja. El objeto es nuevo cada
  // vez: Next le escribe adentro, y al repetirlo ignora el cambio de dirección.
  window.history.pushState({ hasOpenedSheet: true }, "", `?${param}`);
  openedAt = window.location.href;
}

function close() {
  // Sin esto, después de cerrarla el primer "atrás" no haría nada. Con un link
  // directo no hay a dónde volver.
  const wasOpened =
    window.history.state?.hasOpenedSheet || openedAt === window.location.href;
  openedAt = null;
  if (wasOpened) window.history.back();
  else window.history.replaceState(null, "", window.location.pathname);
}

/** Una hoja que vive en la dirección, así "atrás" la cierra. */
export function useSheetParam(param: string) {
  return {
    isOpen: useSearchParams().has(param),
    open: () => open(param),
    close,
  };
}
