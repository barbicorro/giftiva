import { infiniteQueryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/shared/tanstack-query/fetch-json";
import { queryKeys } from "@/shared/tanstack-query/query-keys";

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
    queryKey: queryKeys.feed(),
    queryFn: ({ pageParam }: { pageParam: ActivityCursor | null }) =>
      fetchJson<ActivityPage>(urlOf(pageParam)),
    initialPageParam: null,
    getNextPageParam: (page) => page.next,
  });
