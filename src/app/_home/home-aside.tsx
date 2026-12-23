"use client";

import { NearDatesView } from "@/modules/events";

import { FriendsPanel } from "./friends-panel";

/** Antes de las novedades en el celular; al costado en la computadora. */
export function HomeAside({ viewerId }: { viewerId: string }) {
  return (
    <aside
      aria-label="Gifters y próximos eventos"
      className="flex min-w-0 flex-col gap-7 lg:sticky lg:top-24 lg:order-last lg:self-start lg:pt-2"
    >
      <FriendsPanel viewerId={viewerId} />
      <NearDatesView viewerId={viewerId} />
    </aside>
  );
}
