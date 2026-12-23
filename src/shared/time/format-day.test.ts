import { expect, test } from "vitest";

import { countdown } from "./countdown";
import {
  formatDay,
  formatDayWithYear,
  formatMonthDay,
  MONTH_NAMES,
} from "./format-day";

test.each([
  [0, "hoy"],
  [1, "mañana"],
  [2, "pasado mañana"],
  [12, "en 12 días"],
])("faltando %i días dice %s", (days, text) => {
  expect(countdown(days)).toBe(text);
});

test("escribe el día sin correrse por el huso", () => {
  expect(formatDay("2026-12-25")).toBe("vie 25 dic");
  expect(formatDayWithYear("2028-01-01")).toBe("sáb 1 ene 2028");
  expect(formatMonthDay({ month: 2, day: 29 })).toBe("29 de febrero");
});

test("los meses van de enero a diciembre", () => {
  expect(MONTH_NAMES).toHaveLength(12);
  expect([MONTH_NAMES[0], MONTH_NAMES[11]]).toEqual(["enero", "diciembre"]);
});
