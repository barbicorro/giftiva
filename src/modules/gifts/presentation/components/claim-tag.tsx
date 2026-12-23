import { HandHeart } from "lucide-react";

import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag";

import type { GiftClaim } from "../describe-gift";
import { PhotoBadge } from "./photo-badge";

const TEXTS = {
  free: null,
  mine: "Lo regalás vos",
  promised: "Te lo regalan",
  taken: "Reservado",
} as const;

const giverOf = (claim: GiftClaim) =>
  claim.kind === "taken" ? claim.by : undefined;

/** Nunca una cara: sobre la foto, las caras son de quienes ven el regalo. */
const ICON = <HandHeart aria-hidden="true" className="size-4 flex-none" />;

/** Para no repetir regalos, y para que el dueño no se lo compre. */
export function ClaimTag({ claim }: { claim: GiftClaim }) {
  const giver = giverOf(claim);
  const text = giver ? `Lo regala ${giver.name}` : TEXTS[claim.kind];
  if (!text) return null;

  return (
    <Tag icon={ICON} filled>
      {text}
    </Tag>
  );
}

/** Sobre la foto, donde un nombre no entra. Quién lo regala va en `GiverTag`. */
export function ClaimBadge({ claim }: { claim: GiftClaim }) {
  const text = TEXTS[claim.kind];
  if (!text) return null;

  return (
    <PhotoBadge title={text}>
      <span className="flex min-w-0 items-center gap-1 px-2 [&_svg]:text-paper">
        {ICON}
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
