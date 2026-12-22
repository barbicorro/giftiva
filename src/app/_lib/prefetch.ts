import type { SupabaseClient } from "@supabase/supabase-js";
import type { QueryClient } from "@tanstack/react-query";

import { categoriesQueryOptions } from "@/modules/categories";
import { createCategoriesModule } from "@/modules/categories/categories.module";
import { feedQueryOptions } from "@/modules/feed";
import { createFeedModule } from "@/modules/feed/feed.module";
import { giftsQueryOptions } from "@/modules/gifts";
import { createGiftsModule } from "@/modules/gifts/gifts.module";
import { likesQueryOptions } from "@/modules/likes";
import { createLikesModule } from "@/modules/likes/likes.module";

/*
 * Cada función lee en el servidor lo mismo que después pide el navegador, con
 * la misma clave. Así la primera vista ya llega completa.
 */

export const prefetchCategories = (client: QueryClient, db: SupabaseClient) =>
  client.fetchQuery({
    ...categoriesQueryOptions(),
    queryFn: createCategoriesModule(db).listCategories,
  });

export const prefetchFeed = (
  client: QueryClient,
  db: SupabaseClient,
  viewerId: string,
) =>
  client.fetchInfiniteQuery({
    ...feedQueryOptions(),
    queryFn: ({ pageParam }) =>
      createFeedModule(db).listActivity({ viewerId, before: pageParam }),
  });

export const prefetchGifts = (
  client: QueryClient,
  db: SupabaseClient,
  ownerId: string,
) =>
  client.fetchQuery({
    ...giftsQueryOptions(ownerId),
    queryFn: () => createGiftsModule(db).listGifts(ownerId),
  });

export const prefetchLikes = (
  client: QueryClient,
  db: SupabaseClient,
  ownerId: string,
) =>
  client.fetchQuery({
    ...likesQueryOptions(ownerId),
    queryFn: () => createLikesModule(db).listLikes(ownerId),
  });
