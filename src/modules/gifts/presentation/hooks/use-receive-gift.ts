"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import type { Reception } from "../../domain/gift.entity";
import { receiveGiftAction } from "../actions/gifts.actions";

export const useReceiveGift = (id: string) =>
  useActionMutation(
    (receivedAs: Reception | null) => receiveGiftAction(id, receivedAs),
    {
      success: (receivedAs) => ({
        text: receivedAs
          ? "Pasó a tus regalos pasados."
          : "Volvió a tus ideas de regalo.",
      }),
    },
  );
