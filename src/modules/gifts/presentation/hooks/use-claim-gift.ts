"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { claimGiftAction } from "../actions/gifts.actions";

export const useClaimGift = (id: string) =>
  useActionMutation((isClaimed: boolean) => claimGiftAction(id, isClaimed));
