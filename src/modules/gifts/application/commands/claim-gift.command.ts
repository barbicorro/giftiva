import type { Result } from "@/core/result";

import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: Pick<GiftsRepository, "claim" | "release"> };

export type ClaimGiftInput = {
  id: string;
  /** Falso para arrepentirse. */
  isClaimed: boolean;
};

export const claimGift = (
  { gifts }: Deps,
  { id, isClaimed }: ClaimGiftInput,
): Promise<Result<null>> => (isClaimed ? gifts.claim(id) : gifts.release(id));
