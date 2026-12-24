import Link from "next/link";

import { personPath } from "../../users.routes";
import type { ThemedUser } from "../themed-user";
import { PersonAvatar } from "./person-avatar.component";

/** Solo la foto, para poner a varios en fila. Lleva a su lista. */
export function PersonAvatarLink({ person }: { person: ThemedUser }) {
  return (
    <Link
      href={personPath(person.id)}
      aria-label={person.name}
      title={person.name}
      className="grid size-11 place-items-center rounded-full"
    >
      <span className="rounded-full ring-paper ring-offset-2 hover:ring-2">
        <PersonAvatar person={person} size="base" />
      </span>
    </Link>
  );
}
