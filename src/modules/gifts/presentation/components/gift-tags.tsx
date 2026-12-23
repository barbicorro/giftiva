import { CategoryTag } from "@/modules/categories";
import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag";
import { TimeAgo } from "@/shared/ui/display/time-ago";

import type { Gift } from "../../domain/gift.entity";
import type { GiftNote } from "../describe-gift";
import { SurpriseTag } from "./surprise-tag";

type GiftTagsProps = {
  gift: Gift;
  note: GiftNote | null;
};

export function GiftTags({ gift, note }: GiftTagsProps) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <CategoryTag id={gift.categoryId} />
      {gift.isSurprise && <SurpriseTag />}
      {note && <AuthorTag note={note} />}
      <TimeAgo date={gift.createdAt} className="text-sm" />
    </div>
  );
}

function AuthorTag({ note: { text, author } }: { note: GiftNote }) {
  return <Tag icon={<PersonAvatar person={author} size="xs" />}>{text}</Tag>;
}
