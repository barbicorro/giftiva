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

export const describeGift = (gift: Gift, context: ListContext) => ({
  canEdit:
    context.owner.id === context.viewerId || gift.addedBy === context.viewerId,
  canFeature: context.owner.id === context.viewerId,
  note: noteOf(gift, context),
  audience: {
    text: describeAudience(gift, context),
    viewers: viewersOf(gift, context),
  },
});
