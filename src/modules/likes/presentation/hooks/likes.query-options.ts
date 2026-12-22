import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/lib/api/fetch-json";
import { queryKeys } from "@/core/lib/api/query-keys";

import type { Like } from "../../domain/like.entity";

export const likesQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: queryKeys.likes(ownerId),
    queryFn: () => fetchJson<Like[]>(`/api/likes?ownerId=${ownerId}`),
  });
