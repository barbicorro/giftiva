"use client";

import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

import { pagesOf } from "@/shared/hooks/pages-of";

import { groupActivity } from "../group-activity";
import { feedQueryOptions } from "./feed.query-options";

export function useFeed() {
  const { items, more } = pagesOf(useSuspenseInfiniteQuery(feedQueryOptions()));
  return { posts: groupActivity(items), more };
}
