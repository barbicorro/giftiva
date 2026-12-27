import { queryOptions, skipToken } from "@tanstack/react-query";

import { fetchJson } from "@/core/tanstack-query/fetch-json";

import type { Product } from "../../domain/product.entity";

/** Null mientras no hay un link para leer. */
export const productQueryOptions = (url: string | null) =>
  queryOptions({
    queryKey: ["product", url],
    queryFn: url
      ? () =>
          fetchJson<Product>(`/api/products?${new URLSearchParams({ url })}`)
      : skipToken,
    staleTime: "static",
    meta: { isExternal: true },
    retry: false,
  });
