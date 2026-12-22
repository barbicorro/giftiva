"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { NEW_GIFT_PARAM } from "@/shared/lib/routes";

import type { Gift } from "../../domain/gift.entity";

/**
 * Qué regalo tiene abierta su hoja. El nuevo vive en la dirección, para que el
 * botón de la barra lo abra desde cualquier pantalla y "atrás" lo cierre.
 */
export function useGiftEditor(gifts: Gift[]) {
  const isNew = useSearchParams().has(NEW_GIFT_PARAM);
  const [openId, setOpenId] = useState<string | null>(null);
  const gift = isNew ? undefined : gifts.find(({ id }) => id === openId);

  function close() {
    setOpenId(null);
    if (isNew) window.history.replaceState(null, "", window.location.pathname);
  }

  return {
    gift,
    isOpen: isNew || gift !== undefined,
    create: () => window.history.pushState(null, "", `?${NEW_GIFT_PARAM}`),
    edit: setOpenId,
    close,
  };
}
