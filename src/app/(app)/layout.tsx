import { dehydrate } from "@tanstack/react-query";
import { cookies } from "next/headers";

import { getQueryClient } from "@/app/get-query-client";
import { Hydration } from "@/app/hydration.component";
import { commonFriendsQueryOptions, usersQueryOptions } from "@/modules/users";
import { parseViewMode, VIEW_MODE_COOKIE } from "@/shared/view-mode/view-mode";
import { ViewModeProvider } from "@/shared/view-mode/view-mode-provider.component";

import { loadPeople } from "../_server/load-people";
import { prefetchCategories } from "../_server/prefetch";
import { requireViewer } from "../_server/require-viewer";
import { AppShell } from "../_shell/app-shell.component";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const { db, viewerId } = await requireViewer();
  const client = getQueryClient();
  const [people, store] = await Promise.all([
    client.fetchQuery({ ...usersQueryOptions(), queryFn: loadPeople }),
    cookies(),
    prefetchCategories(client, db),
  ]);
  // Los amigos en común con uno mismo son todos: no hace falta pedirlos.
  client.setQueryData(
    commonFriendsQueryOptions(viewerId).queryKey,
    people.map(({ id }) => id).filter((id) => id !== viewerId),
  );

  return (
    <Hydration state={dehydrate(client)}>
      <ViewModeProvider
        initial={parseViewMode(store.get(VIEW_MODE_COOKIE)?.value)}
      >
        <AppShell viewerId={viewerId}>{children}</AppShell>
      </ViewModeProvider>
    </Hydration>
  );
}
