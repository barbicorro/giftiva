"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import type { Reception } from "../../domain/gift.entity";
import { receiveGiftAction } from "../actions/gifts.actions";

const RECEIVED: Record<Reception, string> = {
  gift: "Regalo recibido",
  purchase: "Regalo comprado",
};

export const useReceiveGift = (id: string) =>
  useActionMutation(
    (receivedAs: Reception | null) => receiveGiftAction(id, receivedAs),
    {
      success: (receivedAs) => ({
        text: receivedAs ? RECEIVED[receivedAs] : "Movido a tus ideas",
      }),
    },
  );
