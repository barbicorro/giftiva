import { NearDatesView } from "@/modules/events";
import { Stack } from "@/shared/ui/layout/stack.component";

import { FriendsPanel } from "./friends-panel.component";

/** Antes de las novedades en el celular; al costado en la computadora. */
export function HomeAside({ viewerId }: { viewerId: string }) {
  return (
    <aside aria-label="Gifters y próximos eventos">
      <Stack>
        <FriendsPanel viewerId={viewerId} />
        <NearDatesView viewerId={viewerId} />
      </Stack>
    </aside>
  );
}
