"use client";

import { ADD_GIFT_PARAM } from "../../gifts.routes";
import { useSheetParam } from "../hooks/use-sheet-param";
import { OwnGiftSheet } from "./own-gift-sheet.component";

/** La hoja de `useAddGift`, disponible en todas las páginas. */
export function NewGift({ viewerId }: { viewerId: string }) {
  const sheet = useSheetParam(ADD_GIFT_PARAM);

  if (!sheet.isOpen) return null;
  return <OwnGiftSheet viewerId={viewerId} onClose={sheet.close} />;
}
