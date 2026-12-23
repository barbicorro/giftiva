"use client";

import { useState } from "react";

import type { GiftTemplate } from "../../domain/gift.entity";

/**
 * Lo que abre el menú de un regalo ajeno. Vive en la página y no en la tarjeta,
 * que puede desaparecer al actualizarse la lista mientras se escribe.
 */
export function useFriendGift() {
  const [copied, setCopied] = useState<GiftTemplate | null>(null);
  const [isClaimed, setIsClaimed] = useState(false);

  return {
    handlers: { onCopy: setCopied, onClaim: setIsClaimed },
    result: {
      copied,
      isClaimed,
      onCopyEnd: () => setCopied(null),
      onClaimSeen: () => setIsClaimed(false),
    },
  };
}

export type FriendGiftHandlers = ReturnType<typeof useFriendGift>["handlers"];
export type FriendGiftResult = ReturnType<typeof useFriendGift>["result"];
