"use client";

import { useEffect, useRef } from "react";

import type { More } from "@/shared/hooks/pages-of";

import { GIFT_ANCHOR_PREFIX } from "../../gifts.routes";

/**
 * Un link puede apuntar a un regalo que está en otra página: las va pidiendo
 * hasta que aparece.
 */
export function useRevealGift({ exists, isLoading, failed, load }: More) {
  const pending = useRef(true);

  useEffect(() => {
    if (!pending.current || isLoading) return;
    const anchor = window.location.hash.slice(1);
    const target = anchor.startsWith(GIFT_ANCHOR_PREFIX)
      ? document.getElementById(anchor)
      : null;
    const canLoad = anchor.startsWith(GIFT_ANCHOR_PREFIX) && exists && !failed;
    target?.scrollIntoView();
    if (target || !canLoad) pending.current = false;
    else load();
  }, [exists, isLoading, failed, load]);
}
