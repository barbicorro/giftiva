"use client";

import type { Gift } from "../../domain/gift.entity";
import { useClaimGift } from "./use-claim-gift";
import { useFeatureGift } from "./use-feature-gift";

/** Lo que se hace desde el menú de un regalo, sin abrir su hoja. */
export function useGiftActions({ id, isFeatured }: Gift) {
  const feature = useFeatureGift(id);
  const claim = useClaimGift(id);

  return {
    error: feature.error ?? claim.error,
    isPending: feature.isPending || claim.isPending,
    toggleFeatured: () => feature.mutate(!isFeatured),
    setClaimed: claim.mutate,
  };
}

export type GiftActions = ReturnType<typeof useGiftActions>;
