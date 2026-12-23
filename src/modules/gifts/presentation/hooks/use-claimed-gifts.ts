"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import { usePeople } from "@/modules/users";

import { groupByOwner } from "../group-by-owner";
import { claimedGiftsQueryOptions } from "./gifts.query-options";

export function useClaimedGifts() {
  const { data } = useSuspenseQuery(claimedGiftsQueryOptions());
  return groupByOwner(data, usePeople());
}
