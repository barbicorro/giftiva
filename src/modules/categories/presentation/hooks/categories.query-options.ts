import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/shared/query/fetch-json";
import { queryKeys } from "@/shared/query/query-keys";

import type { Category } from "../../domain/category.entity";

export const categoriesQueryOptions = () =>
  queryOptions({
    queryKey: queryKeys.categories(),
    queryFn: () => fetchJson<Category[]>("/api/categories"),
  });
