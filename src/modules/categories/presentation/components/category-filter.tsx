"use client";

import { MultiSelect } from "@/shared/ui/multi-select";

import { useCategories } from "../hooks/use-categories";
import { toOption } from "./to-option";

type CategoryFilterProps = {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
};

export function CategoryFilter({ selectedIds, onChange }: CategoryFilterProps) {
  return (
    <MultiSelect
      label="Filtrar por categoría"
      emptyLabel="Todas las categorías"
      options={useCategories().map(toOption)}
      values={selectedIds}
      onChange={onChange}
    />
  );
}
