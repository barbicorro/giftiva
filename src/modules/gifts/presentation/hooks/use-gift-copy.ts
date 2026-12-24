"use client";

import { useState } from "react";

import type { GiftTemplate } from "../../domain/gift.entity";

/**
 * El regalo ajeno que se está sumando a la lista propia. Vive en la página y no
 * en la tarjeta, que puede desaparecer al actualizarse mientras se escribe.
 */
export function useGiftCopy() {
  const [template, setTemplate] = useState<GiftTemplate | null>(null);

  return { template, start: setTemplate, close: () => setTemplate(null) };
}
