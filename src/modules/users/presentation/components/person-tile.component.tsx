import Link from "next/link";

import { cx } from "@/shared/styles/cx";

import { personPath } from "../../users.routes";
import type { ThemedUser } from "../themed-user";
import { PersonAvatar } from "./person-avatar.component";

type PersonTileProps = { person: ThemedUser; size: "tile" | "lg" };

/** La foto y el nombre de alguien, que llevan a su lista. */
export function PersonTile({ person, size }: PersonTileProps) {
  return (
    <Link
      href={personPath(person.id)}
      className="group flex flex-col items-center gap-2 rounded-control text-center"
    >
      <span className="flex rounded-full ring-paper ring-offset-3 group-hover:ring-2">
        <PersonAvatar person={person} size={size} />
      </span>
      <span
        className={cx(
          "line-clamp-2 max-w-full font-semibold wrap-anywhere",
          size === "tile" && "text-sm",
        )}
      >
        {person.name}
      </span>
    </Link>
  );
}
