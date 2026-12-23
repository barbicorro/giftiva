import type { ThemedUser } from "@/modules/users";

import type { CalendarEvent } from "../domain/event.entity";

export type Participants = {
  /** Sin quien mira. */
  people: ThemedUser[];
  /** Los que quien mira no conoce, y por eso no puede ver quiénes son. */
  hidden: number;
};

export function participantsOf(
  { ownerId, guestIds }: Pick<CalendarEvent, "ownerId" | "guestIds">,
  people: ThemedUser[],
  viewerId: string,
): Participants {
  const others = [ownerId, ...guestIds].filter((id) => id !== viewerId);
  const known = people.filter(({ id }) => others.includes(id));
  return { people: known, hidden: others.length - known.length };
}
