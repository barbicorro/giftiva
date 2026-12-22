import type { ThemedUser } from "@/modules/users";

import type { Gift } from "../domain/gift.entity";

export type GiftNote = { text: string; author: ThemedUser };

type Context = { ownerId: string; viewerId: string; people: ThemedUser[] };

/** La nota dice quién lo anotó, si no fue el dueño de la lista. */
function noteOf(
  gift: Gift,
  { ownerId, viewerId, people }: Context,
): GiftNote | null {
  if (gift.addedBy === ownerId) return null;
  const author = people.find((person) => person.id === gift.addedBy);
  if (!author) return null;
  const text =
    author.id === viewerId ? "Lo anotaste vos" : `Lo anotó ${author.name}`;
  return { text, author };
}

export const describeGift = (gift: Gift, context: Context) => ({
  canEdit:
    context.ownerId === context.viewerId || gift.addedBy === context.viewerId,
  note: noteOf(gift, context),
});
