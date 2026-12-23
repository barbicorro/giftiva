"use client";

import { useState } from "react";

import type { Gift } from "../../domain/gift.entity";
import { NEW_GIFT_PARAM } from "../../gifts.routes";
import { useSheetParam } from "./use-sheet-param";

/**
 * Qué regalo tiene abierta su hoja. Guarda el regalo y no su id: al editarlo
 * puede dejar de coincidir con lo que se busca, y la hoja se cerraría sola.
 */
export function useGiftEditor() {
  const creation = useSheetParam(NEW_GIFT_PARAM);
  const [edited, setEdited] = useState<Gift>();
  const gift = creation.isOpen ? undefined : edited;

  function close() {
    setEdited(undefined);
    if (creation.isOpen) creation.close();
  }

  return {
    gift,
    isOpen: creation.isOpen || gift !== undefined,
    create: creation.open,
    edit: setEdited,
    close,
  };
}
