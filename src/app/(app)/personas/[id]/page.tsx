import { dehydrate } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import { getQueryClient } from "@/app/get-query-client";
import { Hydration } from "@/app/hydration.component";

import { ProfileView } from "../../../_profile/profile-view.component";
import { loadPeople } from "../../../_server/load-people";
import {
  prefetchCommonFriends,
  prefetchGifts,
  prefetchGiftsSummary,
  prefetchLikes,
} from "../../../_server/prefetch";
import { requireViewer } from "../../../_server/require-viewer";

export default async function PersonPage({
  params,
}: PageProps<"/personas/[id]">) {
  const { id } = await params;
  const { db, viewerId } = await requireViewer();
  const people = await loadPeople();
  if (!people.some((person) => person.id === id)) notFound();

  const client = getQueryClient();
  await Promise.all([
    prefetchGifts(client, db, id),
    prefetchGiftsSummary(client, db, id),
    prefetchLikes(client, db, id),
    prefetchCommonFriends(client, db, id),
  ]);

  return (
    <Hydration state={dehydrate(client)}>
      <ProfileView key={id} personId={id} viewerId={viewerId} />
    </Hydration>
  );
}
