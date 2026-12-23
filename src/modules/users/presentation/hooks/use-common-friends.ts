"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import type { ThemedUser } from "../themed-user";
import { commonFriendsQueryOptions } from "./common-friends.query-options";
import { usePeople } from "./use-people";

/** En la lista propia, son todos los amigos. */
export function useCommonFriends(personId: string): ThemedUser[] {
  const { data: ids } = useSuspenseQuery(commonFriendsQueryOptions(personId));
  return usePeople().filter(({ id }) => ids.includes(id));
}
