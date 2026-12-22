"use client";

import { useState } from "react";

import { useCategories } from "@/modules/categories";

import type { Gift } from "../../domain/gift.entity";
import { filterGifts } from "../filter-gifts";

export function useGiftFilter(gifts: Gift[]) {
  const categories = useCategories();
  const [search, setSearch] = useState("");
  const [picked, setSelectedIds] = useState<string[]>([]);
  // Una categoría elegida se pudo haber borrado.
  const selectedIds = picked.filter((id) =>
    categories.some((category) => category.id === id),
  );

  return {
    visible: filterGifts(gifts, { search, categoryIds: selectedIds }),
    search,
    setSearch,
    selectedIds,
    setSelectedIds,
  };
}
