import { HandHeart } from "lucide-react";

import { PersonAvatar } from "@/modules/users";
import { Tag } from "@/shared/ui/display/tag";

import type { GiftClaim } from "../describe-gift";

const TEXTS = {
  free: null,
  mine: "Lo regalás vos",
  promised: "Te lo van a regalar",
} as const;

function textOf(claim: GiftClaim): string | null {
  if (claim.kind !== "taken") return TEXTS[claim.kind];
  return claim.by ? `Lo regala ${claim.by.name}` : "Ya lo regala alguien";
}

/** Para no repetir regalos, y para que el dueño no se lo compre. */
export function ClaimTag({ claim }: { claim: GiftClaim }) {
  const text = textOf(claim);
  if (!text) return null;
  const person = claim.kind === "taken" ? claim.by : undefined;
  const icon = person ? (
    <PersonAvatar person={person} size="xs" />
  ) : (
    <HandHeart aria-hidden="true" className="size-4 flex-none" />
  );

  return (
    <Tag icon={icon} filled>
      {text}
    </Tag>
  );
}
