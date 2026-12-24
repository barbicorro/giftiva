"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";

import { pagesOf } from "@/shared/hooks/pages-of";

import { type GiftCriteria, giftsQueryOptions } from "./gifts.query-options";

const SEARCH_ERROR = "No se pudieron buscar los regalos. Revisá tu conexión.";

/**
 * Sin `suspense`: mientras llega una búsqueda se ve la anterior, y si falla se
 * avisa sin perder la página.
 */
export function useGifts(ownerId: string, criteria: GiftCriteria) {
  const query = useInfiniteQuery({
    ...giftsQueryOptions(ownerId, criteria),
    placeholderData: keepPreviousData,
  });
  const { items, more } = pagesOf(query);
  return {
    items,
    more,
    // Una lista vacía que se está actualizando puede haber dejado de estarlo.
    isPending: query.isLoading || (query.isFetching && items.length === 0),
    error: query.isLoadingError ? SEARCH_ERROR : null,
  };
}
