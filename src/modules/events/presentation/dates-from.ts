import {
  type CalendarDate,
  daysUntil,
  monthDayOf,
  nextOccurrence,
} from "@/core/calendar/calendar-date";
import type { ThemedUser } from "@/modules/users";

import type { CalendarEvent } from "../domain/event.entity";

type Subject =
  | { kind: "birthday"; person: ThemedUser }
  | { kind: "event"; event: CalendarEvent };

export type DateItem = Subject & {
  id: string;
  date: CalendarDate;
  /** Negativo si ya pasó. */
  daysLeft: number;
};

export type Dates = {
  /** Lo más cercano primero. */
  upcoming: DateItem[];
  /** Lo más reciente primero. */
  past: DateItem[];
};

type Sources = {
  friends: ThemedUser[];
  events: CalendarEvent[];
  today: CalendarDate;
};

/** Uno que se repite nunca queda en el pasado. */
const eventDate = (
  { date, isYearly }: CalendarEvent,
  today: CalendarDate,
): CalendarDate =>
  isYearly && date < today ? nextOccurrence(monthDayOf(date), today) : date;

const when = (date: CalendarDate, today: CalendarDate) => ({
  date,
  daysLeft: daysUntil(date, today),
});

const birthdaysOf = (friends: ThemedUser[], today: CalendarDate): DateItem[] =>
  friends.flatMap((person) =>
    person.birthday
      ? [
          {
            kind: "birthday",
            person,
            id: person.id,
            ...when(nextOccurrence(person.birthday, today), today),
          },
        ]
      : [],
  );

const datesOf = (events: CalendarEvent[], today: CalendarDate): DateItem[] =>
  events.map((event) => ({
    kind: "event",
    event,
    id: event.id,
    ...when(eventDate(event, today), today),
  }));

export function datesFrom({ friends, events, today }: Sources): Dates {
  const items = [
    ...birthdaysOf(friends, today),
    ...datesOf(events, today),
  ].toSorted((one, other) => one.daysLeft - other.daysLeft);

  return {
    upcoming: items.filter(({ daysLeft }) => daysLeft >= 0),
    past: items.filter(({ daysLeft }) => daysLeft < 0).toReversed(),
  };
}
