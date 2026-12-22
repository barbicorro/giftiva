import type { GiftsRepository } from "../../domain/gifts-repository.interface";
import type { Gift } from "../../domain/gift.entity";

type Deps = { gifts: GiftsRepository };

export const listGifts = ({ gifts }: Deps, ownerId: string): Promise<Gift[]> =>
  gifts.findByOwner(ownerId);
