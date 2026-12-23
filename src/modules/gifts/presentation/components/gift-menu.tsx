"use client";

import { HandHeart, Pencil, Plus } from "lucide-react";

import { MenuAction, MoreMenu } from "@/shared/ui/overlays/more-menu";

import type { Gift, GiftTemplate } from "../../domain/gift.entity";
import type { GiftClaim } from "../describe-gift";
import type { FriendGiftHandlers } from "../hooks/use-friend-gift";
import type { GiftActions } from "../hooks/use-gift-actions";

type GiftMenuProps = FriendGiftHandlers & {
  gift: Gift;
  actions: GiftActions;
  claim: GiftClaim | null;
  copy: GiftTemplate | null;
  canEdit: boolean;
  onEdit: () => void;
};

/** Lo que se puede hacer con un regalo de otra lista. */
export function GiftMenu(props: GiftMenuProps) {
  const { gift, actions, claim, copy, canEdit, onEdit, onCopy, onClaim } =
    props;

  const setClaimed = (isClaimed: boolean) =>
    actions.setClaimed(isClaimed, { onSuccess: () => onClaim(isClaimed) });

  return (
    <MoreMenu label={`Opciones de ${gift.name}`}>
      <ClaimAction
        claim={claim}
        isPending={actions.isPending}
        onChange={setClaimed}
      />
      {copy && (
        <MenuAction icon={Plus} onClick={() => onCopy(copy)}>
          Agregar a mi lista
        </MenuAction>
      )}
      {canEdit && (
        <MenuAction icon={Pencil} onClick={onEdit}>
          Editar
        </MenuAction>
      )}
    </MoreMenu>
  );
}

type ClaimActionProps = {
  claim: GiftClaim | null;
  isPending: boolean;
  onChange: (isClaimed: boolean) => void;
};

function ClaimAction({ claim, isPending, onChange }: ClaimActionProps) {
  if (claim?.kind !== "free" && claim?.kind !== "mine") return null;
  const isMine = claim.kind === "mine";

  return (
    <MenuAction
      icon={HandHeart}
      disabled={isPending}
      onClick={() => onChange(!isMine)}
    >
      {isMine ? "Ya no lo regalo" : "Lo regalo yo"}
    </MenuAction>
  );
}
