import { personPath } from "@/modules/users";

export const CLAIMED_GIFTS_PATH = "/por-regalar";

/** Abre la hoja para sumar un regalo a la lista que está en pantalla. */
export const NEW_GIFT_PARAM = "nuevo";

/** Abre la hoja para sumar un regalo a la lista propia, desde cualquier página. */
export const ADD_GIFT_PARAM = "agregar";

export const newGiftPath = (ownerId: string) =>
  `${personPath(ownerId)}?${NEW_GIFT_PARAM}`;
