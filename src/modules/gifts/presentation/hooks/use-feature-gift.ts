"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { featureGiftAction } from "../actions/gifts.actions";

export const useFeatureGift = (id: string) =>
  useActionMutation(
    (isFeatured: boolean) => featureGiftAction(id, isFeatured),
    {
      success: (isFeatured) => ({
        text: isFeatured ? "Regalo destacado" : "Ya no está destacado",
      }),
    },
  );
