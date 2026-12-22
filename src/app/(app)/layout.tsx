import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getQueryClient } from "@/core/tanstack-query/query-client";
import { usersQueryOptions } from "@/modules/users";

import { loadPeople } from "../_server/load-people";
import { requireViewer } from "../_server/require-viewer";
import { AppShell } from "../_shell/app-shell";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const { viewerId } = await requireViewer();
  const client = getQueryClient();
  await client.fetchQuery({ ...usersQueryOptions(), queryFn: loadPeople });

  return (
    <HydrationBoundary state={dehydrate(client)}>
      <AppShell viewerId={viewerId}>{children}</AppShell>
    </HydrationBoundary>
  );
}
