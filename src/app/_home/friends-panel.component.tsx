"use client";

import { InviteButton } from "@/modules/invitations";
import { PersonTile, useFriends } from "@/modules/users";
import { Section } from "@/shared/ui/layout/section.component";

/** En el celular es una fila que se desliza; en la computadora, una columna. */
export function FriendsPanel({ viewerId }: { viewerId: string }) {
  const friends = useFriends(viewerId);

  return (
    <Section as="h2" title="Gifters" action={<InviteButton />}>
      {/* Cada avatar tiene 0.75rem de aire a los costados: con px-2 queda al ras del título. */}
      <ul className="-mx-5 -my-2 flex gap-2 overflow-x-auto px-2 py-2 empty:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-y-6 lg:overflow-visible lg:px-0">
        {friends.map((friend) => (
          <li key={friend.id} className="w-22 flex-none lg:w-auto">
            <PersonTile person={friend} size="tile" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
