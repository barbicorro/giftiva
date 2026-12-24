"use client";

import type { ListContext } from "../describe-audience";
import { describeSharedGift, type SharedGift } from "../describe-gift";
import { useClaimGift } from "./use-claim-gift";

/** Lo que se puede hacer con un regalo que se ve afuera de su lista. */
export function useSharedGift(gift: SharedGift, context: ListContext) {
  const { error, isPending, mutate } = useClaimGift(gift.id);

  return {
    ...describeSharedGift(gift, context),
    error,
    actions: { isPending, setClaimed: mutate },
  };
}
