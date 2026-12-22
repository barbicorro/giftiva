import type { Gift } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: GiftsRepository };

export const listGifts = ({ gifts }: Deps, ownerId: string): Promise<Gift[]> =>
  gifts.findByOwner(ownerId);
