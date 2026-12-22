const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const UNITS = [
  { unit: "year", seconds: 365 * DAY },
  { unit: "month", seconds: 30 * DAY },
  { unit: "week", seconds: 7 * DAY },
  { unit: "day", seconds: DAY },
  { unit: "hour", seconds: HOUR },
  { unit: "minute", seconds: MINUTE },
] as const;

const format = new Intl.RelativeTimeFormat("es", { numeric: "auto" });

/** "hace 2 horas", "ayer". Cuenta tiempo y no fechas, así no depende del huso. */
export function timeAgo(date: string, now: number): string {
  const elapsed = (now - Date.parse(date)) / 1000;
  const match = UNITS.find(({ seconds }) => elapsed >= seconds);
  if (!match) return "recién";
  return format.format(-Math.floor(elapsed / match.seconds), match.unit);
}
