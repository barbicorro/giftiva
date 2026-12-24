import Link from "next/link";
import type { ComponentProps } from "react";

import { PersonAvatar, personPath } from "@/modules/users";
import { Title } from "@/shared/ui/layout/title.component";

import { GiftList } from "./gift-list.component";

/** Lo que se le va a regalar a una persona, con las cards de siempre. */
export function OwnerGifts(props: ComponentProps<typeof GiftList>) {
  const { owner } = props;

  return (
    <section aria-label={`Para ${owner.name}`}>
      <Title as="h2" variant="subtitle" className="mb-4">
        <Link
          href={personPath(owner.id)}
          className="inline-flex min-h-11 max-w-full items-center gap-3 hover:text-paper"
        >
          <PersonAvatar person={owner} size="md" />
          <span className="truncate">Para {owner.name}</span>
        </Link>
      </Title>
      <GiftList {...props} />
    </section>
  );
}
