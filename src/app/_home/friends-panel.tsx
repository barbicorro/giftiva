"use client";

import { InviteButton } from "@/modules/invitations";
import { PersonTile, usePeople } from "@/modules/users";
import { SectionHeading } from "@/shared/ui/layout/section-heading";

/** En el celular es una fila que se desliza; en la computadora, una columna. */
export function FriendsPanel({ viewerId }: { viewerId: string }) {
  const friends = usePeople().filter(({ id }) => id !== viewerId);

  return (
    <aside
      aria-labelledby="amigos"
      className="min-w-0 lg:sticky lg:top-24 lg:order-last lg:self-start lg:pt-2"
    >
      <SectionHeading id="amigos" title="Gifters" action={<InviteButton />} />
      <ul className="-mx-5 mt-3 flex gap-4 overflow-x-auto px-5 py-2 empty:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-y-6 lg:overflow-visible lg:px-0">
        {friends.map((friend) => (
          <li key={friend.id} className="w-20 flex-none lg:w-auto">
            <PersonTile person={friend} size="tile" />
          </li>
        ))}
      </ul>
    </aside>
  );
}
