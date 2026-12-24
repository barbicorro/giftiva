import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";

import { type Cursor, cursorParams, type Page } from "@/core/pagination/page";
import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { ClaimedGift, Gift, GiftsSummary } from "../../domain/gift.entity";

export type GiftCriteria = {
  isReceived: boolean;
  search: string;
  categoryIds: string[];
};

/** Todas las ideas, que es lo primero que se ve. */
export const EVERY_GIFT: GiftCriteria = {
  isReceived: false,
  search: "",
  categoryIds: [],
};

function urlOf(
  ownerId: string,
  { isReceived, search, categoryIds }: GiftCriteria,
  before: Cursor | null,
): string {
  const params = new URLSearchParams({
    ownerId,
    search,
    ...cursorParams(before),
  });
  if (isReceived) params.set("received", "");
  for (const id of categoryIds) params.append("categoryId", id);
  return `/api/gifts?${params}`;
}

export const giftsQueryOptions = (ownerId: string, criteria: GiftCriteria) =>
  infiniteQueryOptions({
    queryKey: ["gifts", ownerId, criteria],
    queryFn: ({ pageParam }: { pageParam: Cursor | null }) =>
      fetchJson<Page<Gift>>(urlOf(ownerId, criteria, pageParam)),
    initialPageParam: null,
    getNextPageParam: (page) => page.next,
  });

export const claimedGiftsQueryOptions = () =>
  queryOptions({
    queryKey: ["claimed-gifts"],
    queryFn: () => fetchJson<ClaimedGift[]>("/api/gifts/claimed"),
  });

export const giftsSummaryQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: ["gifts-summary", ownerId],
    queryFn: () =>
      fetchJson<GiftsSummary>(`/api/gifts/summary?ownerId=${ownerId}`),
  });
