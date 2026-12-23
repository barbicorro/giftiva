import type { ThemedUser } from "@/modules/users";

import type { ClaimedGift } from "../domain/gift.entity";

export type OwnerGroup = { owner: ThemedUser; gifts: ClaimedGift[] };

/** Un grupo por cada dueño que tiene algo, en el orden de `people`. */
export const groupByOwner = (
  gifts: ClaimedGift[],
  people: ThemedUser[],
): OwnerGroup[] =>
  people
    .map((owner) => ({
      owner,
      gifts: gifts.filter(({ ownerId }) => ownerId === owner.id),
    }))
    .filter((group) => group.gifts.length > 0);
