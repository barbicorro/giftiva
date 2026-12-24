import { dehydrate } from "@tanstack/react-query";

import { getQueryClient } from "@/app/get-query-client";
import { Hydration } from "@/app/hydration.component";
import { FeedView } from "@/modules/feed";
import { WithAside } from "@/shared/ui/layout/with-aside.component";

import { HomeAside } from "../../_home/home-aside.component";
import { prefetchEvents, prefetchFeed } from "../../_server/prefetch";
import { requireViewer } from "../../_server/require-viewer";

export default async function HomePage() {
  const { db, viewerId } = await requireViewer();
  const client = getQueryClient();
  await Promise.all([
    prefetchFeed(client, db, viewerId),
    prefetchEvents(client, db),
  ]);

  return (
    <Hydration state={dehydrate(client)}>
      <WithAside aside={<HomeAside viewerId={viewerId} />}>
        <FeedView viewerId={viewerId} />
      </WithAside>
    </Hydration>
  );
}
