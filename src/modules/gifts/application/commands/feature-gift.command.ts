import { fail, type Result } from "@/core/result";

import { FEATURED_MAX } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: Pick<GiftsRepository, "find" | "feature"> };

export type FeatureGiftInput = {
  id: string;
  /** Quien tiene la sesión: solo se destaca en la lista propia. */
  ownerId: string;
  isFeatured: boolean;
};

const TOO_MANY = `Podés destacar hasta ${FEATURED_MAX} regalos. Dejá de destacar uno para agregar otro.`;

export async function featureGift(
  { gifts }: Deps,
  { id, ownerId, isFeatured }: FeatureGiftInput,
): Promise<Result<null>> {
  if (!isFeatured) return gifts.feature(id, false);

  // La base también lo controla, pero no dice por qué no se pudo.
  const featured = await gifts.find({
    ownerId,
    group: "featured",
    search: "",
    categoryIds: [],
    before: null,
    limit: FEATURED_MAX,
  });
  const isFull = featured.length >= FEATURED_MAX;
  return isFull ? fail(TOO_MANY) : gifts.feature(id, true);
}
