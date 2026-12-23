"use client";

import { useSearchParams } from "next/navigation";

/** Una hoja que vive en la dirección, así "atrás" la cierra. */
export function useSheetParam(param: string) {
  return {
    isOpen: useSearchParams().has(param),
    open: () => window.history.pushState(null, "", `?${param}`),
    close: () =>
      window.history.replaceState(null, "", window.location.pathname),
  };
}
