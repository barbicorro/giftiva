import { infiniteQueryOptions } from "@tanstack/react-query";

import { type Cursor, cursorParams, type Page } from "@/core/pagination/page";
import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { Activity } from "../../domain/activity.entity";

const urlOf = (before: Cursor | null) =>
  `/api/feed?${new URLSearchParams(cursorParams(before))}`;

export const feedQueryOptions = () =>
  infiniteQueryOptions({
    queryKey: ["feed"],
    queryFn: ({ pageParam }: { pageParam: Cursor | null }) =>
      fetchJson<Page<Activity>>(urlOf(pageParam)),
    initialPageParam: null,
    getNextPageParam: (page) => page.next,
  });
