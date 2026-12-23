"use client";

import { useSearchParams } from "next/navigation";

/** Marca la entrada del historial que agregó la hoja al abrirse. */
const OPENED = { hasOpenedSheet: true };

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
    open: () => window.history.pushState(OPENED, "", `?${param}`),
    close,
  };
}
