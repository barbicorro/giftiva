import { queryOptions } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { Category } from "../../domain/category.entity";

export const categoriesQueryOptions = () =>
  queryOptions({
    queryKey: ["categories"],
    queryFn: () => fetchJson<Category[]>("/api/categories"),
    // Son fijas: no se vuelven a pedir.
    staleTime: "static",
  });
