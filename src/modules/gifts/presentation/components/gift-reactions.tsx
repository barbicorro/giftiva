"use client";

import { HandHeart, Plus } from "lucide-react";

import { ReactionButton } from "@/shared/ui/actions/reaction-button";
import { FormError } from "@/shared/ui/forms/form-error";

import type { ListContext } from "../describe-audience";
import { describeSharedGift, type SharedGift } from "../describe-gift";
import { useClaimGift } from "../hooks/use-claim-gift";
import type { FriendGiftHandlers } from "../hooks/use-friend-gift";
import { ClaimTag } from "./claim-tag";

type GiftReactionsProps = ListContext &
  FriendGiftHandlers & { gift: SharedGift };

/** Regalarlo o sumarlo a la lista propia, a un toque y sin ir a la de su dueño. */
export function GiftReactions(props: GiftReactionsProps) {
  const { gift, onCopy, onClaim, ...context } = props;
  const { claim, copy } = describeSharedGift(gift, context);
  if (!claim) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {claim.kind === "free" || claim.kind === "mine" ? (
        <ClaimButton
          giftId={gift.id}
          isMine={claim.kind === "mine"}
          onClaim={onClaim}
        />
      ) : (
        <ClaimTag claim={claim} />
      )}
      {copy && (
        <ReactionButton icon={Plus} onClick={() => onCopy(copy)}>
          A mi lista
        </ReactionButton>
      )}
    </div>
  );
}

type ClaimButtonProps = Pick<FriendGiftHandlers, "onClaim"> & {
  giftId: string;
  isMine: boolean;
};

/** Cambia apenas se toca, sin esperar a que se guarde. Si falla, vuelve atrás. */
function ClaimButton({ giftId, isMine, onClaim }: ClaimButtonProps) {
  const { error, isPending, pending, mutate } = useClaimGift(giftId);
  const isClaimed = pending ?? isMine;

  function toggle() {
    if (isPending) return;
    mutate(!isMine, { onSuccess: () => onClaim(!isMine) });
  }

  return (
    <>
      <ReactionButton
        icon={HandHeart}
        aria-pressed={isClaimed}
        aria-disabled={isPending}
        onClick={toggle}
      >
        Lo regalo yo
      </ReactionButton>
      <FormError message={error} />
    </>
  );
}
