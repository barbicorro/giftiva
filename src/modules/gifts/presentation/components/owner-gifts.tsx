import Link from "next/link";

import { PersonAvatar, personPath } from "@/modules/users";

import type { Gift } from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { GiftList } from "./gift-list";

type OwnerGiftsProps = ListContext & {
  gifts: Gift[];
  onEdit: (gift: Gift) => void;
};

/** Los regalos de una persona, con su nombre como título. */
export function OwnerGifts({ gifts, onEdit, ...context }: OwnerGiftsProps) {
  const { owner } = context;

  return (
    <section aria-label={`Para ${owner.name}`} className="mt-9">
      <h2 className="font-display text-title">
        <Link
          href={personPath(owner.id)}
          className="inline-flex min-h-11 items-center gap-3 hover:text-paper"
        >
          <PersonAvatar person={owner} size="md" />
          {owner.name}
        </Link>
      </h2>
      <GiftList {...context} gifts={gifts} mode="list" onEdit={onEdit} />
    </section>
  );
}
