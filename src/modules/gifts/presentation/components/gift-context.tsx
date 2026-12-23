import { Clock } from "lucide-react";

import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag";
import { TimeAgo } from "@/shared/ui/display/time-ago";

import type { Gift } from "../../domain/gift.entity";
import type { GiftNote } from "../describe-gift";
import { SurpriseTag } from "./surprise-tag";

type GiftContextProps = {
  gift: Gift;
  note: GiftNote | null;
};

/** Cuándo se anotó, quién y si es sorpresa. Va chico: lo importante es el regalo. */
export function GiftContext({ gift, note }: GiftContextProps) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
      <Tag icon={<Clock aria-hidden="true" className="size-3.5 flex-none" />}>
        <TimeAgo date={gift.createdAt} />
      </Tag>
      {note && <AuthorTag note={note} />}
      {gift.isSurprise && <SurpriseTag />}
    </div>
  );
}

function AuthorTag({ note: { text, author } }: { note: GiftNote }) {
  return <Tag icon={<PersonAvatar person={author} size="xs" />}>{text}</Tag>;
}
