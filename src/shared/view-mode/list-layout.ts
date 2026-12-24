import type { ViewMode } from "./view-mode";

/**
 * Cómo se acomoda toda lista de publicaciones o regalos. Las tarjetas van en 1
 * columna en celular, 2 en tablet y 3 en escritorio. El margen negativo saca el
 * espacio que deja abajo la última fila.
 */
export const LIST_LAYOUT: Record<ViewMode, string> = {
  cards:
    "-mb-10 grid grid-cols-1 gap-x-4 sm:grid-cols-2 sm:gap-x-6 xl:grid-cols-3",
  list: "divide-y divide-line/30",
};
