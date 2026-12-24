import { Clock, Eye } from "lucide-react";

import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag.component";
import { TimeAgo } from "@/shared/ui/display/time-ago.component";

import { type Gift, isTaken } from "../../domain/gift.entity";
import type { GiftAudience, GiftClaim, GiftNote } from "../describe-gift";
import { GiverTag } from "./claim-tag.component";
import { SurpriseTag } from "./surprise-tag.component";

type GiftContextProps = {
  gift: Gift;
  note: GiftNote | null;
  audience: GiftAudience | null;
  /** Null si quién lo regala ya se lee en otro lado. */
  claim: GiftClaim | null;
};

/** Cuándo se agregó o se recibió, quién y si es sorpresa. Va chico: lo importante es el regalo. */
export function GiftContext(props: GiftContextProps) {
  const { gift, note, audience, claim } = props;

  return (
    <div className="mt-2 flex flex-wrap content-start items-center gap-x-3 gap-y-1">
      <Tag icon={<Clock aria-hidden="true" className="size-3.5 flex-none" />}>
        <TimeAgo date={gift.receivedAt ?? gift.createdAt} />
      </Tag>
      {note && <AuthorTag note={note} />}
      {gift.isSurprise && <SurpriseTag />}
      {claim && <GiverTag claim={claim} />}
      {audience && isTaken(gift) && <AudienceTag audience={audience} />}
    </div>
  );
}

function AuthorTag({ note: { text, author } }: { note: GiftNote }) {
  return <Tag icon={<PersonAvatar person={author} size="icon" />}>{text}</Tag>;
}

function AudienceTag({ audience }: { audience: GiftAudience }) {
  return (
    <Tag icon={<Eye aria-hidden="true" className="size-3.5 flex-none" />}>
      {audience.text}
    </Tag>
  );
}
