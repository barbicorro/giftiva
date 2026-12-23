import { describe, expect, test } from "vitest";

import {
  calendarDateAt,
  dateInYear,
  daysUntil,
  isMonthDay,
  monthDayOf,
  nextOccurrence,
} from "./calendar-date";

const LEAP_DAY = { month: 2, day: 29 };

test.each([
  ["2026-12-24T02:59:59Z", "2026-12-23"],
  ["2026-12-24T03:00:00Z", "2026-12-24"],
])("a las %s en Argentina es %s", (time, date) => {
  expect(calendarDateAt(Date.parse(time))).toBe(date);
});

test.each([
  [{ month: 12, day: 31 }, true],
  [LEAP_DAY, true],
  [{ month: 2, day: 30 }, false],
  [{ month: 4, day: 31 }, false],
  [{ month: 13, day: 1 }, false],
  [{ month: 0, day: 1 }, false],
  [{ month: 1, day: 0 }, false],
  [{ month: 1, day: 1.5 }, false],
  [{ month: Number.NaN, day: 1 }, false],
])("isMonthDay(%j) es %s", (monthDay, valid) => {
  expect(isMonthDay(monthDay)).toBe(valid);
});

test("monthDayOf y dateInYear son inversas", () => {
  expect(monthDayOf("2026-03-04")).toEqual({ month: 3, day: 4 });
  expect(dateInYear({ month: 3, day: 4 }, 2026)).toBe("2026-03-04");
});

describe("nextOccurrence", () => {
  test.each([
    ["hoy", { month: 12, day: 23 }, "2026-12-23"],
    ["más adelante este año", { month: 12, day: 25 }, "2026-12-25"],
    ["ya pasó", { month: 1, day: 4 }, "2027-01-04"],
  ])("%s", (_name, monthDay, date) => {
    expect(nextOccurrence(monthDay, "2026-12-23")).toBe(date);
  });

  test.each([
    ["2027-01-01", "2027-02-28"],
    ["2028-01-01", "2028-02-29"],
    ["2027-03-01", "2028-02-29"],
  ])("el 29 de febrero, desde %s, cae el %s", (today, date) => {
    expect(nextOccurrence(LEAP_DAY, today)).toBe(date);
  });
});

test.each([
  ["2026-12-23", 0],
  ["2026-12-24", 1],
  ["2027-01-04", 12],
  ["2026-12-20", -3],
])("hasta el %s faltan %i", (date, days) => {
  expect(daysUntil(date, "2026-12-23")).toBe(days);
});
