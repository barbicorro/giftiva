"use client";

import type { ThemedUser } from "../themed-user";
import { usePeople } from "./use-people";

/** La página ya comprobó que existe. */
export function usePerson(id: string): ThemedUser {
  const person = usePeople().find((user) => user.id === id);
  if (!person) throw new Error("Esa persona ya no está.");
  return person;
}
