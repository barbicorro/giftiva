import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

export const commonFriendsQueryOptions = (personId: string) =>
  queryOptions({
    queryKey: ["common-friends", personId],
    queryFn: () =>
      fetchJson<string[]>(`/api/common-friends?ownerId=${personId}`),
  });
