import type { QueryClient } from "@tanstack/react-query";

import type { Db } from "@/core/supabase/client";
import { categoriesQueryOptions } from "@/modules/categories";
import { createCategoriesModule } from "@/modules/categories/categories.module";
import { eventsQueryOptions } from "@/modules/events";
import { createEventsModule } from "@/modules/events/events.module";
import { feedQueryOptions } from "@/modules/feed";
import { createFeedModule } from "@/modules/feed/feed.module";
import {
  claimedGiftsQueryOptions,
  EVERY_GIFT,
  giftsQueryOptions,
  giftsSummaryQueryOptions,
} from "@/modules/gifts";
import { createGiftsModule } from "@/modules/gifts/gifts.module";
import { likesQueryOptions } from "@/modules/likes";
import { createLikesModule } from "@/modules/likes/likes.module";
import { commonFriendsQueryOptions } from "@/modules/users";
import { createUsersModule } from "@/modules/users/users.module";

/*
 * Cada función lee en el servidor lo mismo que después pide el navegador, con
 * la misma clave. Así la primera vista ya llega completa.
 */

export const prefetchCategories = (client: QueryClient, db: Db) =>
  client.fetchQuery({
    ...categoriesQueryOptions(),
    queryFn: createCategoriesModule(db).listCategories,
  });

export const prefetchClaimedGifts = (
  client: QueryClient,
  db: Db,
  viewerId: string,
) =>
  client.fetchQuery({
    ...claimedGiftsQueryOptions(),
    queryFn: () => createGiftsModule(db).listClaimedGifts(viewerId),
  });

export const prefetchCommonFriends = (
  client: QueryClient,
  db: Db,
  ownerId: string,
) =>
  client.fetchQuery({
    ...commonFriendsQueryOptions(ownerId),
    queryFn: () => createUsersModule(db).listCommonFriendIds(ownerId),
  });

export const prefetchEvents = (client: QueryClient, db: Db) =>
  client.fetchQuery({
    ...eventsQueryOptions(),
    queryFn: createEventsModule(db).listEvents,
  });

export const prefetchFeed = (client: QueryClient, db: Db, viewerId: string) =>
  client.fetchInfiniteQuery({
    ...feedQueryOptions(),
    queryFn: ({ pageParam }) =>
      createFeedModule(db).listActivity({ viewerId, before: pageParam }),
  });

export const prefetchGifts = (client: QueryClient, db: Db, ownerId: string) =>
  client.fetchInfiniteQuery({
    ...giftsQueryOptions(ownerId, EVERY_GIFT),
    queryFn: ({ pageParam }) =>
      createGiftsModule(db).listGifts({
        ownerId,
        ...EVERY_GIFT,
        before: pageParam,
      }),
  });

export const prefetchGiftsSummary = (
  client: QueryClient,
  db: Db,
  ownerId: string,
) =>
  client.fetchQuery({
    ...giftsSummaryQueryOptions(ownerId),
    queryFn: () => createGiftsModule(db).summarizeGifts(ownerId),
  });

export const prefetchLikes = (client: QueryClient, db: Db, ownerId: string) =>
  client.fetchQuery({
    ...likesQueryOptions(ownerId),
    queryFn: () => createLikesModule(db).listLikes(ownerId),
  });
