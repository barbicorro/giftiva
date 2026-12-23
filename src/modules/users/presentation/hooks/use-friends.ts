"use client";

import type { ThemedUser } from "../themed-user";
import { usePeople } from "./use-people";

/** Todas las personas que ve quien mira, menos quien mira. */
export const useFriends = (viewerId: string): ThemedUser[] =>
  usePeople().filter(({ id }) => id !== viewerId);
