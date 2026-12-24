import { Users } from "lucide-react";
import Link from "next/link";

import { PersonAvatar, personPath, type ThemedUser } from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper.component";
import { Tag } from "@/shared/ui/display/tag.component";

import {
  PICTURE,
  PostCard,
  type PostFrame,
  TITLE_LINK,
} from "./post-card.component";

type PersonPostProps = PostFrame & { person: ThemedUser };

export function PersonPost({ person, ...frame }: PersonPostProps) {
  const picture = (
    <div
      className={cx(
        PICTURE,
        "relative grid place-items-center overflow-hidden",
      )}
    >
      <WrappingPaper theme={person.theme} />
      <span className="relative rounded-full ring-4 ring-white">
        <PersonAvatar
          person={person}
          size={frame.mode === "cards" ? "lg" : "md"}
        />
      </span>
    </div>
  );

  return (
    <PostCard
      {...frame}
      picture={picture}
      eyebrow={
        <Tag icon={<Users aria-hidden="true" className="size-3.5 flex-none" />}>
          Gifters
        </Tag>
      }
      title={
        <Link href={personPath(person.id)} className={TITLE_LINK}>
          La lista de {person.name}
        </Link>
      }
    />
  );
}
