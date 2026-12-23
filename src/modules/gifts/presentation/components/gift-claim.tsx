"use client";

import { HandHeart } from "lucide-react";

import { PersonAvatar, type ThemedUser } from "@/modules/users";
import { Button } from "@/shared/ui/actions/button";
import { Tag } from "@/shared/ui/display/tag";
import { FormError } from "@/shared/ui/forms/form-error";

import type { GiftClaim as Claim } from "../describe-gift";
import { useClaimGift } from "../hooks/use-claim-gift";

type GiftClaimProps = { giftId: string; claim: Claim };

/** Para no repetir regalos, y para que el dueño no se lo compre. */
export function GiftClaim({ giftId, claim }: GiftClaimProps) {
  if (claim.kind === "promised") {
    return <ClaimTag text="Te lo van a regalar" />;
  }
  if (claim.kind === "taken") {
    const text = claim.by
      ? `Lo regala ${claim.by.name}`
      : "Ya lo regala alguien";
    return <ClaimTag text={text} person={claim.by} />;
  }
  return <ClaimButton giftId={giftId} isMine={claim.kind === "mine"} />;
}

function ClaimTag({ text, person }: { text: string; person?: ThemedUser }) {
  const icon = person ? (
    <PersonAvatar person={person} size="xs" />
  ) : (
    <HandHeart aria-hidden="true" className="size-4 flex-none" />
  );

  return (
    <div className="mt-2">
      <Tag icon={icon} filled>
        {text}
      </Tag>
    </div>
  );
}

function ClaimButton({ giftId, isMine }: { giftId: string; isMine: boolean }) {
  const { mutate, isPending, error } = useClaimGift(giftId);

  return (
    <div className="mt-2">
      <Button
        variant={isMine ? "primary" : "secondary"}
        aria-pressed={isMine}
        disabled={isPending}
        onClick={() => mutate(!isMine)}
      >
        <HandHeart aria-hidden="true" className="size-5 flex-none" />
        {isMine ? "Lo regalás vos" : "Lo regalo yo"}
      </Button>
      <FormError message={error} />
    </div>
  );
}
