import { CategoryTag } from "@/modules/categories";
import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag";
import { TimeAgo } from "@/shared/ui/display/time-ago";

import type { Gift } from "../../domain/gift.entity";
import type { GiftNote } from "../describe-gift";
import { AudienceTags } from "./audience-tags";

type GiftTagsProps = {
  gift: Gift;
  note: GiftNote | null;
  audience: string;
};

export function GiftTags({ gift, note, audience }: GiftTagsProps) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
      <CategoryTag id={gift.categoryId} />
      <AudienceTags gift={gift} audience={audience} />
      {note && <AuthorTag note={note} />}
      <TimeAgo date={gift.createdAt} className="text-sm" />
    </div>
  );
}

function AuthorTag({ note: { text, author } }: { note: GiftNote }) {
  return <Tag icon={<PersonAvatar person={author} size="xs" />}>{text}</Tag>;
}
