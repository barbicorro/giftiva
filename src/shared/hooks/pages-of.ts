import type { InfiniteData } from "@tanstack/react-query";

import type { Page } from "@/core/pagination/page";

type PagedQuery<T> = {
  data: InfiniteData<Page<T>> | undefined;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  fetchNextPage: (options: { cancelRefetch: boolean }) => Promise<unknown>;
};

export type More = {
  /** Cuántas cosas ya se cargaron. */
  shown: number;
  exists: boolean;
  isLoading: boolean;
  failed: boolean;
  load: () => void;
};

/** Las páginas de una consulta como una sola lista, y cómo pedir la que sigue. */
export function pagesOf<T>(query: PagedQuery<T>): { items: T[]; more: More } {
  const items = query.data?.pages.flatMap((page) => page.items) ?? [];
  return {
    items,
    more: {
      shown: items.length,
      exists: query.hasNextPage,
      isLoading: query.isFetchingNextPage,
      failed: query.isFetchNextPageError,
      // Si ya hay un pedido en camino, no lo repite.
      load: () => void query.fetchNextPage({ cancelRefetch: false }),
    },
  };
}
