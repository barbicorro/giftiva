import { Gift, HandHeart, ShoppingBag } from "lucide-react";

import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag.component";

import type { GiftClaim } from "../describe-gift";
import { PhotoBadge } from "./photo-badge.component";

const TEXTS = {
  free: null,
  mine: "Lo regalás vos",
  promised: "Te lo regalan",
  taken: "Reservado",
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
function ClaimIcon({ claim }: { claim: GiftClaim }) {
  const className = "size-4 flex-none";
  if (claim.kind !== "received")
    return <HandHeart aria-hidden="true" className={className} />;
  return claim.as === "gift" ? (
    <Gift aria-hidden="true" className={className} />
  ) : (
    <ShoppingBag aria-hidden="true" className={className} />
  );
}

/** Para no repetir regalos, y para que el dueño no se lo compre. */
export function ClaimTag({ claim }: { claim: GiftClaim }) {
  const giver = giverOf(claim);
  const text = giver ? `Lo regala ${giver.name}` : textOf(claim);
  if (!text) return null;

  return (
    <Tag icon={<ClaimIcon claim={claim} />} filled>
      {text}
    </Tag>
  );
}

/** Sobre la foto, donde un nombre no entra. Quién lo regala va en `GiverTag`. */
export function ClaimBadge({ claim }: { claim: GiftClaim }) {
  const text = textOf(claim);
  if (!text) return null;

  return (
    <PhotoBadge title={text}>
      <span className="flex min-w-0 items-center gap-1 px-2 [&_svg]:text-paper">
        <ClaimIcon claim={claim} />
        <span className="truncate">{text}</span>
      </span>
    </PhotoBadge>
  );
}

export function GiverTag({ claim }: { claim: GiftClaim }) {
  const giver = giverOf(claim);
  if (!giver) return null;
  return (
    <Tag icon={<PersonAvatar person={giver} size="icon" />}>
      Lo regala {giver.name}
    </Tag>
  );
}
