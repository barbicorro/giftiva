"use client";

import { useState } from "react";

import { useDebouncedValue } from "@/shared/hooks/use-debounced-value";

import type { GiftCriteria } from "./gifts.query-options";

const TYPING_MS = 250;

export function useGiftFilter(availableIds: string[]) {
  const [search, setSearch] = useState("");
  const [picked, setSelectedIds] = useState<string[]>([]);
  // Al borrar el último regalo de una categoría elegida, deja de filtrar.
  const available = (id: string) => availableIds.includes(id);
  const selectedIds = picked.filter(available);
  const criteria: Omit<GiftCriteria, "isReceived"> = {
    search: useDebouncedValue(search, TYPING_MS).trim(),
    categoryIds: selectedIds,
  };

  return {
    criteria,
    search,
    setSearch,
    availableIds,
    selectedIds,
    setSelectedIds,
  };
}

export type GiftFilter = ReturnType<typeof useGiftFilter>;
