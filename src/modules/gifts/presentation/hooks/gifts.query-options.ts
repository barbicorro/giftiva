import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/shared/query/fetch-json";
import { queryKeys } from "@/shared/query/query-keys";

import type { Gift } from "../../domain/gift.entity";

export const giftsQueryOptions = (ownerId: string) =>
  queryOptions({
    queryKey: queryKeys.gifts(ownerId),
    queryFn: () => fetchJson<Gift[]>(`/api/gifts?ownerId=${ownerId}`),
  });
