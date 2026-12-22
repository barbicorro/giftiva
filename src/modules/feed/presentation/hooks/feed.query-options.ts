import { infiniteQueryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type {
  ActivityCursor,
  ActivityPage,
} from "../../domain/activity.entity";

function urlOf(before: ActivityCursor | null): string {
  if (!before) return "/api/feed";
  const params = new URLSearchParams({
    before: before.createdAt,
    beforeId: before.id,
  });
  return `/api/feed?${params}`;
}

export const feedQueryOptions = () =>
  infiniteQueryOptions({
    queryKey: ["feed"],
    queryFn: ({ pageParam }: { pageParam: ActivityCursor | null }) =>
      fetchJson<ActivityPage>(urlOf(pageParam)),
    initialPageParam: null,
    getNextPageParam: (page) => page.next,
  });
