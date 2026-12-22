"use client";

import { useState } from "react";

import type { Gift } from "../../domain/gift.entity";
import { filterGifts } from "../filter-gifts";

export function useGiftFilter(gifts: Gift[]) {
  const [search, setSearch] = useState("");
  const [picked, setSelectedIds] = useState<string[]>([]);
  const availableIds = gifts.flatMap(({ categoryId }) => categoryId ?? []);
  // Al borrar el último regalo de una categoría elegida, deja de filtrar.
  const selectedIds = picked.filter((id) => availableIds.includes(id));

  return {
    visible: filterGifts(gifts, { search, categoryIds: selectedIds }),
    search,
    setSearch,
    availableIds,
    selectedIds,
    setSelectedIds,
  };
}

export type GiftFilter = ReturnType<typeof useGiftFilter>;
