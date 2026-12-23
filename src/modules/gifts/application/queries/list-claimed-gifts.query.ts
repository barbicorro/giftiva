import type { ClaimedGift } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: Pick<GiftsRepository, "findClaimedBy"> };

/** Lo que una persona va a regalar, en todas las listas. */
export const listClaimedGifts = (
  { gifts }: Deps,
  personId: string,
): Promise<ClaimedGift[]> => gifts.findClaimedBy(personId);
