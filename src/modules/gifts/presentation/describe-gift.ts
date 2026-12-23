import type { ThemedUser } from "@/modules/users";

import type { Gift } from "../domain/gift.entity";
import {
  describeAudience,
  type ListContext,
  type Viewers,
  viewersOf,
} from "./describe-audience";

export type GiftAudience = { text: string; viewers: Viewers };

export type GiftNote = { text: string; author: ThemedUser };

export type GiftClaim =
  | { kind: "free" }
  | { kind: "mine" }
  /** En mi lista. No dice quién, para no arruinar la sorpresa. */
  | { kind: "promised" }
  /** Sin `by` si quien mira no lo conoce. */
  | { kind: "taken"; by: ThemedUser | undefined };

/** Null si no hay nada que decir: es mi lista y todavía no lo regala nadie. */
function claimOf(
  { isClaimed, claimedBy }: Gift,
  { owner, viewerId, people }: ListContext,
): GiftClaim | null {
  const isMine = owner.id === viewerId;
  if (!isClaimed) return isMine ? null : { kind: "free" };
  if (isMine) return { kind: "promised" };
  if (claimedBy === viewerId) return { kind: "mine" };
  return { kind: "taken", by: people.find(({ id }) => id === claimedBy) };
}

/** La nota dice quién lo anotó, si no fue el dueño de la lista. */
function noteOf(
  gift: Gift,
  { owner, viewerId, people }: ListContext,
): GiftNote | null {
  if (gift.addedBy === owner.id) return null;
  const author = people.find((person) => person.id === gift.addedBy);
  if (!author) return null;
  const text =
    author.id === viewerId ? "Lo anotaste vos" : `Lo anotó ${author.name}`;
  return { text, author };
}

export function describeGift(gift: Gift, context: ListContext) {
  const claim = claimOf(gift, context);

  return {
    claim,
    // Lo que ya regala otra persona no necesita precio, y mostrarlo incomoda.
    price: claim?.kind === "taken" ? null : gift.price,
    canEdit:
      context.owner.id === context.viewerId ||
      gift.addedBy === context.viewerId,
    canFeature: context.owner.id === context.viewerId,
    note: noteOf(gift, context),
    audience: {
      text: describeAudience(gift, context),
      viewers: viewersOf(gift, context),
    },
  };
}
