import { dehydrate } from "@tanstack/react-query";

import { getQueryClient } from "@/app/get-query-client";
import { Hydration } from "@/app/hydration";
import { FeedView } from "@/modules/feed";

import { HomeAside } from "../_home/home-aside";
import { prefetchEvents, prefetchFeed } from "../_server/prefetch";
import { requireViewer } from "../_server/require-viewer";

export default async function HomePage() {
  const { db, viewerId } = await requireViewer();
  const client = getQueryClient();
  await Promise.all([
    prefetchFeed(client, db, viewerId),
    prefetchEvents(client, db),
  ]);

  return (
    <Hydration state={dehydrate(client)}>
      <div className="page-width grid gap-7 py-7 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 lg:py-10">
        <HomeAside viewerId={viewerId} />
        <FeedView viewerId={viewerId} />
      </div>
    </Hydration>
  );
}
