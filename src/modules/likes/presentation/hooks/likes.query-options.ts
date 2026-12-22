import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/shared/tanstack-query/fetch-json";
import { queryKeys } from "@/shared/tanstack-query/query-keys";

import type { Like } from "../../domain/like.entity";

export const likesQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: queryKeys.likes(ownerId),
    queryFn: () => fetchJson<Like[]>(`/api/likes?ownerId=${ownerId}`),
  });
