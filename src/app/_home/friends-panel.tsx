"use client";

import { InviteButton } from "@/modules/invitations";
import { PersonTile, useFriends } from "@/modules/users";
import { SectionHeading } from "@/shared/ui/layout/section-heading";

/** En el celular es una fila que se desliza; en la computadora, una columna. */
export function FriendsPanel({ viewerId }: { viewerId: string }) {
  const friends = useFriends(viewerId);

  return (
    <section aria-labelledby="amigos">
      <SectionHeading id="amigos" title="Gifters" action={<InviteButton />} />
      {/* Cada avatar tiene 0.5rem de aire a los costados: con px-3 queda al ras del título. */}
      <ul className="-mx-5 -my-2 flex gap-4 overflow-x-auto px-3 py-2 empty:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-y-6 lg:overflow-visible lg:px-0">
        {friends.map((friend) => (
          <li key={friend.id} className="w-20 flex-none lg:w-auto">
            <PersonTile person={friend} size="tile" />
          </li>
        ))}
      </ul>
    </section>
  );
}
