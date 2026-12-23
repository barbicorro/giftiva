import { expect, test } from "vitest";

import type { MonthDay } from "@/core/calendar/calendar-date";
import type { ThemedUser } from "@/modules/users";
import { THEMES } from "@/shared/theme/theme";

import type { CalendarEvent } from "../domain/event.entity";
import { datesFrom } from "./dates-from";
import { participantsOf } from "./participants-of";

const TODAY = "2026-12-23";

const person = (id: string, birthday: MonthDay | null = null): ThemedUser => ({
  id,
  name: id,
  color: null,
  pattern: null,
  about: null,
  avatarPath: null,
  sizes: { top: null, pants: null, shoes: null },
  birthday,
  theme: THEMES[0],
});

const event = (changes: Partial<CalendarEvent>): CalendarEvent => ({
  id: "evento",
  ownerId: "ana",
  name: "Evento",
  description: null,
  date: TODAY,
  isYearly: false,
  guestIds: [],
  photoPath: null,
  ...changes,
});

const summary = (items: { id: string; daysLeft: number }[]) =>
  items.map(({ id, daysLeft }) => [id, daysLeft]);

test("junta cumpleaños y eventos, lo más cercano primero", () => {
  const { upcoming } = datesFrom({
    friends: [person("beto", { month: 1, day: 4 }), person("caro")],
    events: [
      event({ id: "año nuevo", date: "2027-01-01" }),
      event({ id: "hoy" }),
    ],
    today: TODAY,
  });
  expect(summary(upcoming)).toEqual([
    ["hoy", 0],
    ["año nuevo", 9],
    ["beto", 12],
  ]);
});

test("lo que pasó va aparte, lo más reciente primero", () => {
  const { upcoming, past } = datesFrom({
    friends: [],
    events: [
      event({ id: "viejo", date: "2026-12-01" }),
      event({ id: "ayer", date: "2026-12-22" }),
    ],
    today: TODAY,
  });
  expect(upcoming).toEqual([]);
  expect(summary(past)).toEqual([
    ["ayer", -1],
    ["viejo", -22],
  ]);
});

test.each([
  ["ya pasó", "2020-12-25", "2026-12-25"],
  ["pasó este año", "2020-03-04", "2027-03-04"],
  ["todavía no empezó", "2028-03-04", "2028-03-04"],
])("uno que se repite y %s cae en la próxima", (_name, date, next) => {
  const { upcoming } = datesFrom({
    friends: [],
    events: [event({ date, isYearly: true })],
    today: TODAY,
  });
  expect(upcoming.map((item) => item.date)).toEqual([next]);
});

test("quien participa ve a los que conoce y cuántos más hay", () => {
  const dinner = event({ guestIds: ["beto", "caro", "nico"] });
  const { people, hidden } = participantsOf(
    dinner,
    [person("ana"), person("beto"), person("caro")],
    "beto",
  );
  expect(people.map(({ id }) => id)).toEqual(["ana", "caro"]);
  expect(hidden).toBe(1);
});
