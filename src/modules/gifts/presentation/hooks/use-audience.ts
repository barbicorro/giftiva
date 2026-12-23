"use client";

import { useState } from "react";

import type { Gift } from "../../domain/gift.entity";
import { describeAudience, type ListContext } from "../describe-audience";

/** Quién va a ver el regalo que se está editando. */
export function useAudience(gift: Gift | undefined, context: ListContext) {
  const [isSurprise, setIsSurprise] = useState(gift?.isSurprise ?? false);
  const [visibility, setVisibility] = useState(gift?.visibility ?? "friends");
  const [viewerIds, setViewerIds] = useState(gift?.viewerIds ?? []);
  const addedBy = gift ? gift.addedBy : context.viewerId;
  const audience = { isSurprise, visibility, viewerIds, addedBy };
  const isChoosing = visibility === "chosen" && viewerIds.length === 0;

  return {
    ...audience,
    setIsSurprise,
    setVisibility,
    setViewerIds,
    summary: isChoosing
      ? "Elegí al menos una persona."
      : `${describeAudience(audience, context)}.`,
  };
}
