import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/lib/api/fetch-json";
import { queryKeys } from "@/core/lib/api/query-keys";

import type { Category } from "../../domain/category.entity";

export const categoriesQueryOptions = () =>
  queryOptions({
    queryKey: queryKeys.categories(),
    queryFn: () => fetchJson<Category[]>("/api/categories"),
  });
