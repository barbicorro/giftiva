import { CategoryTag } from "@/modules/categories";
import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag";

import type { GiftNote } from "../describe-gift";

type GiftTagsProps = { categoryId: string | null; note: GiftNote | null };

export function GiftTags({ categoryId, note }: GiftTagsProps) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 empty:hidden">
      <CategoryTag id={categoryId} />
      {note && <AuthorTag note={note} />}
    </div>
  );
}

function AuthorTag({ note: { text, author } }: { note: GiftNote }) {
  return <Tag icon={<PersonAvatar person={author} size="xs" />}>{text}</Tag>;
}
