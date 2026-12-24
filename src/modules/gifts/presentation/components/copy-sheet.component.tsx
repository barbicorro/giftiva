"use client";

import type { useGiftCopy } from "../hooks/use-gift-copy";
import { OwnGiftSheet } from "./own-gift-sheet.component";

type CopySheetProps = {
  viewerId: string;
  copy: ReturnType<typeof useGiftCopy>;
};

/** La hoja que abre `useGiftCopy` para agregar un regalo ajeno a la lista propia. */
export function CopySheet({ viewerId, copy }: CopySheetProps) {
  const { template, close } = copy;
  if (!template) return null;

  return (
    <OwnGiftSheet viewerId={viewerId} template={template} onClose={close} />
  );
}
