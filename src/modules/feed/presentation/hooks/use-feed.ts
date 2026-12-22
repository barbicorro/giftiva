"use client";

import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

import { groupActivity } from "../group-activity";
import { feedQueryOptions } from "./feed.query-options";

export function useFeed() {
  const query = useSuspenseInfiniteQuery(feedQueryOptions());

  return {
    posts: groupActivity(query.data.pages.flatMap(({ items }) => items)),
    hasMore: query.hasNextPage,
    isLoadingMore: query.isFetchingNextPage,
    loadMore: () => void query.fetchNextPage(),
  };
}
