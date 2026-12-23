import { expect, test } from "vitest";

import { timeAgo } from "./time-ago";

const NOW = Date.parse("2026-12-22T12:00:00Z");

test.each([
  ["2026-12-22T11:59:30Z", "recién"],
  // El reloj del servidor puede ir un poco adelantado.
  ["2026-12-22T12:00:05Z", "recién"],
  ["2026-12-22T11:55:00Z", "hace 5 minutos"],
  ["2026-12-22T09:00:00Z", "hace 3 horas"],
  ["2026-12-21T11:00:00Z", "ayer"],
  ["2026-12-10T12:00:00Z", "la semana pasada"],
  ["2026-10-01T12:00:00Z", "hace 2 meses"],
])("%s es %s", (date, text) => {
  expect(timeAgo(date, NOW)).toBe(text);
});
