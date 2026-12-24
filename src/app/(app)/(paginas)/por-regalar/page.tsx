import { dehydrate } from "@tanstack/react-query";

import { getQueryClient } from "@/app/get-query-client";
import { Hydration } from "@/app/hydration.component";
import { ClaimedGiftsView } from "@/modules/gifts";

import { prefetchClaimedGifts } from "../../../_server/prefetch";
import { requireViewer } from "../../../_server/require-viewer";

export default async function ClaimedGiftsPage() {
  const { db, viewerId } = await requireViewer();
  const client = getQueryClient();
  await prefetchClaimedGifts(client, db, viewerId);

  return (
    <Hydration state={dehydrate(client)}>
      <ClaimedGiftsView viewerId={viewerId} />
    </Hydration>
  );
}
