const format = new Intl.RelativeTimeFormat("es", { numeric: "auto" });

/** Hasta acá el idioma tiene una palabra: "hoy", "mañana", "pasado mañana". */
const NAMED_DAYS = 2;

/** "hoy", "mañana", "en 12 días". */
export const countdown = (days: number): string =>
  days <= NAMED_DAYS ? format.format(days, "day") : `en ${days} días`;
