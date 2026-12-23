/** Un día sin hora, "2026-12-25". Escrito así, el orden del texto es el del tiempo. */
export type CalendarDate = string;

/** Un día de todos los años. */
export type MonthDay = { month: number; day: number };

/**
 * El mismo huso en el servidor y en el navegador. Con el de cada uno, "hoy"
 * podría ser un día distinto y la primera vista no coincidiría.
 */
const TIME_ZONE = "America/Argentina/Buenos_Aires";
export const MONTHS_IN_YEAR = 12;
const DAY_MS = 24 * 60 * 60 * 1000;
/** El año de un `MonthDay` que hay que escribir entero. Tiene 29 de febrero. */
export const LEAP_YEAR = 2000;

// El formato de Canadá es año, mes y día, separados por guiones.
const isoDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export const calendarDateAt = (time: number): CalendarDate =>
  isoDay.format(time);

const daysInMonth = (year: number, month: number): number =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();

export const isMonthDay = ({ month, day }: MonthDay): boolean =>
  Number.isInteger(month) &&
  Number.isInteger(day) &&
  month >= 1 &&
  month <= MONTHS_IN_YEAR &&
  day >= 1 &&
  day <= daysInMonth(LEAP_YEAR, month);

export function monthDayOf(date: CalendarDate): MonthDay {
  const [, month, day] = date.split("-").map(Number);
  return { month, day };
}

/** Ese día en un año. El 29 de febrero pasa al 28 si el año no lo tiene. */
export function dateInYear(
  { month, day }: MonthDay,
  year: number,
): CalendarDate {
  const existing = Math.min(day, daysInMonth(year, month));
  return new Date(Date.UTC(year, month - 1, existing))
    .toISOString()
    .slice(0, "yyyy-mm-dd".length);
}

/** La próxima vez que cae ese día. Hoy también cuenta. */
export function nextOccurrence(
  monthDay: MonthDay,
  today: CalendarDate,
): CalendarDate {
  const year = Number(today.slice(0, "yyyy".length));
  const thisYear = dateInYear(monthDay, year);
  return thisYear >= today ? thisYear : dateInYear(monthDay, year + 1);
}

/** Cuántos días faltan. Es negativo si ya pasó. */
export const daysUntil = (date: CalendarDate, today: CalendarDate): number =>
  (Date.parse(date) - Date.parse(today)) / DAY_MS;
