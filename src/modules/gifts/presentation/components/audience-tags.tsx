import { Lock, PartyPopper, UserCheck } from "lucide-react";

import { Tag } from "@/shared/ui/display/tag";

import type { Gift } from "../../domain/gift.entity";

const ICON = "size-4 flex-none";

type AudienceTagsProps = { gift: Gift; audience: string };

/** Lo que ven todos los amigos no lleva aviso. */
export function AudienceTags({ gift, audience }: AudienceTagsProps) {
  const Icon = gift.visibility === "private" ? Lock : UserCheck;

  return (
    <>
      {gift.isSurprise && <SurpriseTag />}
      {gift.visibility !== "friends" && (
        <Tag icon={<Icon aria-hidden="true" className={ICON} />}>
          {audience}
        </Tag>
      )}
    </>
  );
}

export function SurpriseTag() {
  return (
    <Tag icon={<PartyPopper aria-hidden="true" className={ICON} />}>
      Sorpresa
    </Tag>
  );
}
