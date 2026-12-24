import { Gift, HandHeart, type LucideIcon, ShoppingBag } from "lucide-react";

import { PersonAvatar } from "@/modules/users";
import { PhotoBadge } from "@/shared/ui/display/photo-badge.component";
import { Tag } from "@/shared/ui/display/tag.component";

import type { GiftClaim } from "../describe-gift";

const TEXTS = {
  free: null,
  mine: "Lo regalás vos",
  promised: "Te lo regalan",
  taken: "Ya lo regalan",
} as const;

const RECEIVED_TEXTS = {
  gift: { mine: "Te lo regalaron", theirs: "Se lo regalaron" },
  purchase: { mine: "Te lo compraste", theirs: "Se lo compró" },
} as const;

function textOf(claim: GiftClaim) {
  if (claim.kind !== "received") return TEXTS[claim.kind];
  return RECEIVED_TEXTS[claim.as][claim.isOwner ? "mine" : "theirs"];
}

const giverOf = (claim: GiftClaim) =>
  claim.kind === "taken" ? claim.by : undefined;

/** Nunca una cara: sobre la foto, las caras son de quienes ven el regalo. */
function iconOf(claim: GiftClaim): LucideIcon {
  if (claim.kind !== "received") return HandHeart;
  return claim.as === "gift" ? Gift : ShoppingBag;
}

/** Para no repetir regalos, y para que el dueño no se lo compre. */
export function ClaimTag({ claim }: { claim: GiftClaim }) {
  const giver = giverOf(claim);
  const text = giver ? `Lo regala ${giver.name}` : textOf(claim);
  if (!text) return null;

  return (
    <Tag icon={iconOf(claim)} filled>
      {text}
    </Tag>
  );
}

/** Sobre la foto, donde un nombre no entra. Quién lo regala va en `GiverTag`. */
export function ClaimBadge({ claim }: { claim: GiftClaim }) {
  const text = textOf(claim);
  if (!text) return null;

  return <PhotoBadge icon={iconOf(claim)}>{text}</PhotoBadge>;
}

export function GiverTag({ claim }: { claim: GiftClaim }) {
  const giver = giverOf(claim);
  if (!giver) return null;
  return (
    <Tag media={<PersonAvatar person={giver} size="icon" />}>
      Lo regala {giver.name}
    </Tag>
  );
}
