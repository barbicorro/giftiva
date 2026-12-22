"use client";

import { useEffect, useState } from "react";

const NOTICE_MS = 2000;

/** Copia un texto y avisa por un momento que salió bien. */
export function useCopy() {
  const [copiedAt, setCopiedAt] = useState<number | null>(null);

  useEffect(() => {
    if (copiedAt === null) return undefined;
    const timer = setTimeout(() => setCopiedAt(null), NOTICE_MS);
    return () => clearTimeout(timer);
  }, [copiedAt]);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAt(Date.now());
    } catch {
      // Sin permiso para copiar, el texto sigue a la vista para seleccionarlo.
      setCopiedAt(null);
    }
  }

  return { copied: copiedAt !== null, copy };
}
