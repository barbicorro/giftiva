import type { ThemedUser } from "@/modules/users";

import type { Gift, GiftTemplate } from "../domain/gift.entity";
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

/** Lo que hace falta para regalarlo o copiarlo, también fuera de su lista. */
export type SharedGift = Pick<
  Gift,
  | "id"
  | "name"
  | "url"
  | "price"
  | "photoPath"
  | "categoryId"
  | "isClaimed"
  | "claimedBy"
>;

/** Null si no hay nada que decir: es mi lista y todavía no lo regala nadie. */
function claimOf(
  { isClaimed, claimedBy }: SharedGift,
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

/** Sin el motivo ni quién lo ve, que son de la otra persona. */
const copyOf = ({
  name,
  url,
  price,
  photoPath,
  categoryId,
}: SharedGift): GiftTemplate => ({ name, url, price, photoPath, categoryId });

/** Null si lo ven todos, que es lo habitual y no necesita aviso. */
function audienceOf(gift: Gift, context: ListContext): GiftAudience | null {
  if (gift.visibility === "friends") return null;
  return {
    text: describeAudience(gift, context),
    viewers: viewersOf(gift, context),
  };
}

export function describeSharedGift(gift: SharedGift, context: ListContext) {
  const claim = claimOf(gift, context);
  // Lo que ya regala otra persona no necesita precio, y mostrarlo incomoda.
  const price = claim?.kind === "taken" ? null : gift.price;
  const isMine = context.owner.id === context.viewerId;

  return { claim, price, copy: isMine ? null : copyOf({ ...gift, price }) };
}

export function describeGift(gift: Gift, context: ListContext) {
  const { owner, viewerId } = context;
  const isMine = owner.id === viewerId;

  return {
    ...describeSharedGift(gift, context),
    canEdit: isMine || gift.addedBy === viewerId,
    canFeature: isMine,
    note: noteOf(gift, context),
    audience: audienceOf(gift, context),
  };
}
