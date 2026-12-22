import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";

import { getQueryClient } from "@/shared/providers/query-client";

import {
  prefetchCategories,
  prefetchGifts,
  prefetchLikes,
} from "../../../_lib/prefetch";
import { loadPeople, requireViewer } from "../../../_lib/viewer";
import { ProfileView } from "../../../_profile/profile-view";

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
