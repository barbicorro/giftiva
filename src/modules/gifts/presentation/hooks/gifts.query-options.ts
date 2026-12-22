import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { Gift } from "../../domain/gift.entity";

export const giftsQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: ["gifts", ownerId],
    queryFn: () => fetchJson<Gift[]>(`/api/gifts?ownerId=${ownerId}`),
  });
