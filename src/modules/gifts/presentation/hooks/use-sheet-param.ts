"use client";

import { useSearchParams } from "next/navigation";

function open(param: string) {
  // Marca la entrada del historial que agregó la hoja. El objeto es nuevo cada
  // vez: Next le escribe adentro, y al repetirlo ignora el cambio de dirección.
  window.history.pushState({ hasOpenedSheet: true }, "", `?${param}`);
}

function close() {
  // Sin esto, después de cerrarla el primer "atrás" no haría nada. Con un link
  // directo no hay a dónde volver.
  if (window.history.state?.hasOpenedSheet) window.history.back();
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
