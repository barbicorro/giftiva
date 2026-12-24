import { dehydrate } from "@tanstack/react-query";

import { getQueryClient } from "@/app/get-query-client";
import { Hydration } from "@/app/hydration.component";
import { DatesView } from "@/modules/events";

import { prefetchEvents } from "../../../_server/prefetch";
import { requireViewer } from "../../../_server/require-viewer";

export default async function DatesPage() {
  const { db, viewerId } = await requireViewer();
  const client = getQueryClient();
  await prefetchEvents(client, db);

  return (
    <Hydration state={dehydrate(client)}>
      <DatesView viewerId={viewerId} />
    </Hydration>
  );
}
