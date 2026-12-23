"use client";

import { ADD_GIFT_PARAM } from "../../gifts.routes";
import { useSheetParam } from "../hooks/use-sheet-param";
import { OwnGiftSheet } from "./own-gift-sheet";

/** La hoja de `useAddGift`, disponible en todas las páginas. */
export function NewGift({ viewerId }: { viewerId: string }) {
  const sheet = useSheetParam(ADD_GIFT_PARAM);

  return (
    <OwnGiftSheet
      viewerId={viewerId}
      isOpen={sheet.isOpen}
      onClose={sheet.close}
    />
  );
}
