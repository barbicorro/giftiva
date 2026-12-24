"use client";

import type { Gift } from "../../domain/gift.entity";
import { useClaimGift } from "./use-claim-gift";
import { useFeatureGift } from "./use-feature-gift";
import { useReceiveGift } from "./use-receive-gift";

/** Lo que se hace desde el menú de un regalo, sin abrir su hoja. */
export function useGiftActions({ id, isFeatured }: Gift) {
  const feature = useFeatureGift(id);
  const claim = useClaimGift(id);
  const receive = useReceiveGift(id);

  // Un error viejo no tiene que tapar lo último que se hizo.
  const [last] = [feature, claim, receive].toSorted(
    (a, b) => b.submittedAt - a.submittedAt,
  );

  return {
    error: last.error,
    isPending: feature.isPending || claim.isPending || receive.isPending,
    toggleFeatured: () => feature.mutate(!isFeatured),
    setClaimed: claim.mutate,
    setReceived: receive.mutate,
  };
}

export type GiftActions = ReturnType<typeof useGiftActions>;
