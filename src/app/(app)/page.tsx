import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { FeedView } from "@/modules/feed";
import { getQueryClient } from "@/shared/tanstack-query/query-client";

import { FriendsPanel } from "../_home/friends-panel";
import { prefetchCategories, prefetchFeed } from "../_server/prefetch";
import { requireViewer } from "../_server/require-viewer";

export default async function HomePage() {
  const { db, viewerId } = await requireViewer();
  const client = getQueryClient();
  await Promise.all([
    prefetchFeed(client, db, viewerId),
    prefetchCategories(client, db),
  ]);

  return (
    <HydrationBoundary state={dehydrate(client)}>
      <div className="page-width grid gap-7 py-7 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 lg:py-10">
        <FriendsPanel viewerId={viewerId} />
        <FeedView viewerId={viewerId} />
      </div>
    </HydrationBoundary>
  );
}
