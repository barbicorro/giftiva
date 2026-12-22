import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import { getQueryClient } from "@/shared/tanstack-query/query-client";

import { ProfileView } from "../../../_profile/profile-view";
import { loadPeople } from "../../../_server/load-people";
import {
  prefetchCategories,
  prefetchGifts,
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
    prefetchLikes(client, db, id),
    prefetchCategories(client, db),
  ]);

  return (
    <HydrationBoundary state={dehydrate(client)}>
      <ProfileView key={id} personId={id} viewerId={viewerId} />
    </HydrationBoundary>
  );
}
