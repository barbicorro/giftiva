import {
  type CalendarDate,
  dateInYear,
  LEAP_YEAR,
  type MonthDay,
  MONTHS_IN_YEAR,
} from "@/core/calendar/calendar-date";

const LOCALE = "es-AR";
/** Un día no tiene huso: se escribe en el mismo en que se lee, UTC. */
const timeZone = "UTC";

const dayAndMonth = new Intl.DateTimeFormat(LOCALE, {
  timeZone,
  day: "numeric",
  month: "long",
});
const weekday = new Intl.DateTimeFormat(LOCALE, { timeZone, weekday: "short" });
const shortDay = new Intl.DateTimeFormat(LOCALE, {
  timeZone,
  day: "numeric",
  month: "short",
});
const month = new Intl.DateTimeFormat(LOCALE, { timeZone, month: "long" });

/** "4 de marzo" */
export const formatMonthDay = (monthDay: MonthDay): string =>
  dayAndMonth.format(Date.parse(dateInYear(monthDay, LEAP_YEAR)));

/** "vie 25 dic". Corto, para que entre en una línea del celular. */
export const formatDay = (date: CalendarDate): string =>
  `${weekday.format(Date.parse(date))} ${shortDay.format(Date.parse(date))}`;

/** "vie 25 dic 2026" */
export const formatDayWithYear = (date: CalendarDate): string =>
  `${formatDay(date)} ${date.slice(0, "yyyy".length)}`;

/** De "enero" a "diciembre". */
export const MONTH_NAMES: string[] = Array.from(
  { length: MONTHS_IN_YEAR },
  (_, position) => month.format(Date.UTC(LEAP_YEAR, position)),
);
