"use client";

import { PersonAvatarLink, usePeople } from "@/modules/users";

import type { CalendarEvent } from "../../domain/event.entity";
import { participantsOf } from "../participants-of";

type EventGuestsProps = { event: CalendarEvent; viewerId: string };

/** Con quiénes se comparte. Cada uno lleva a su lista. */
export function EventGuests({ event, viewerId }: EventGuestsProps) {
  const { people, hidden } = participantsOf(event, usePeople(), viewerId);
  if (people.length + hidden === 0) return null;

  return (
    <ul
      aria-label="Participan"
      className="mt-1 -ml-1 flex flex-wrap items-center"
    >
      {people.map((person) => (
        <li key={person.id}>
          <PersonAvatarLink person={person} />
        </li>
      ))}
      {hidden > 0 && (
        <li className="ml-1 font-semibold text-ink-soft">+{hidden}</li>
      )}
    </ul>
  );
}
