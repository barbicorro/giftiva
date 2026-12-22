import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { Like } from "../../domain/like.entity";

export const likesQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: ["likes", ownerId],
    queryFn: () => fetchJson<Like[]>(`/api/likes?ownerId=${ownerId}`),
  });
