"use client";

import { HandHeart, Pencil, Plus } from "lucide-react";

import { MenuAction } from "@/shared/ui/overlays/menu-item.component";
import { MoreMenu } from "@/shared/ui/overlays/more-menu.component";

import type { GiftTemplate } from "../../domain/gift.entity";
import type { GiftClaim, SharedGift } from "../describe-gift";
import type { GiftActions } from "../hooks/use-gift-actions";

type GiftMenuProps = {
  gift: Pick<SharedGift, "name">;
  actions: Pick<GiftActions, "isPending" | "setClaimed">;
  claim: GiftClaim | null;
  copy: GiftTemplate | null;
  onCopy: (template: GiftTemplate) => void;
  /** Solo si quien mira lo puede editar. */
  onEdit?: () => void;
};

/** Lo que se puede hacer con un regalo de otra lista. */
export function GiftMenu(props: GiftMenuProps) {
  const { gift, actions, claim, copy, onEdit, onCopy } = props;

  return (
    <MoreMenu label={`Opciones de ${gift.name}`}>
      <ClaimAction
        claim={claim}
        isPending={actions.isPending}
        onChange={actions.setClaimed}
      />
      {copy && (
        <MenuAction icon={Plus} onClick={() => onCopy(copy)}>
          Agregar a mi lista
        </MenuAction>
      )}
      {onEdit && (
        <MenuAction icon={Pencil} onClick={onEdit}>
          Editar
        </MenuAction>
      )}
    </MoreMenu>
  );
}

const isClaimedByMe = (claim: GiftClaim) =>
  claim.kind === "mine" || (claim.kind === "received" && claim.canRelease);

type ClaimActionProps = {
  claim: GiftClaim | null;
  isPending: boolean;
  onChange: (isClaimed: boolean) => void;
};

function ClaimAction({ claim, isPending, onChange }: ClaimActionProps) {
  const isMine = claim !== null && isClaimedByMe(claim);
  if (claim?.kind !== "free" && !isMine) return null;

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
