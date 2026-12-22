import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { usersQueryOptions } from "@/modules/users";
import { getQueryClient } from "@/shared/providers/query-client";

import { loadPeople, requireViewer } from "../_server/viewer";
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
