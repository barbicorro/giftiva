"use client";

import { HandHeart, Pencil, Plus } from "lucide-react";
import { useState } from "react";

import { MenuAction, MoreMenu } from "@/shared/ui/overlays/more-menu";

import type { Gift } from "../../domain/gift.entity";
import type { GiftClaim, GiftClone } from "../describe-gift";
import type { GiftActions } from "../hooks/use-gift-actions";
import { OwnGiftSheet } from "./own-gift-sheet";

type GiftMenuProps = {
  gift: Gift;
  actions: GiftActions;
  claim: GiftClaim | null;
  clone: GiftClone | null;
  canEdit: boolean;
  onEdit: () => void;
};

/** Lo que se puede hacer con un regalo de otra lista. */
export function GiftMenu(props: GiftMenuProps) {
  const { gift, actions, claim, clone, canEdit, onEdit } = props;
  const [isCloning, setIsCloning] = useState(false);

  return (
    <>
      <MoreMenu label={`Opciones de ${gift.name}`}>
        <ClaimAction claim={claim} actions={actions} />
        {clone && (
          <MenuAction icon={Plus} onClick={() => setIsCloning(true)}>
            Agregar a mi lista
          </MenuAction>
        )}
        {canEdit && (
          <MenuAction icon={Pencil} onClick={onEdit}>
            Editar
          </MenuAction>
        )}
      </MoreMenu>
      {clone && (
        <OwnGiftSheet
          {...clone}
          isOpen={isCloning}
          onClose={() => setIsCloning(false)}
        />
      )}
    </>
  );
}

function ClaimAction({
  claim,
  actions,
}: Pick<GiftMenuProps, "claim" | "actions">) {
  if (claim?.kind !== "free" && claim?.kind !== "mine") return null;
  const isMine = claim.kind === "mine";

  return (
    <MenuAction
      icon={HandHeart}
      disabled={actions.isPending}
      onClick={() => actions.setClaimed(!isMine)}
    >
      {isMine ? "Ya no lo regalo" : "Lo regalo yo"}
    </MenuAction>
  );
}
