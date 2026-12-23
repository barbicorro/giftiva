import type { GiftsSummary } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: GiftsRepository };

export const summarizeGifts = (
  { gifts }: Deps,
  ownerId: string,
): Promise<GiftsSummary> => gifts.summarize(ownerId);
