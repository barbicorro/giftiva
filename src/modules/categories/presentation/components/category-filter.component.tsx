"use client";

import { MultiSelect } from "@/shared/ui/forms/multi-select.component";

import { useCategories } from "../hooks/use-categories";
import { toOption } from "../to-option";

type CategoryFilterProps = {
  /** Las que tienen algo para mostrar. */
  availableIds: string[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
};

export function CategoryFilter(props: CategoryFilterProps) {
  const { availableIds, selectedIds, onChange } = props;
  const categories = useCategories().filter(({ id }) =>
    availableIds.includes(id),
  );
  if (categories.length === 0) return null;

  return (
    <MultiSelect
      label="Filtrar por categoría"
      emptyLabel="Todas las categorías"
      options={categories.map(toOption)}
      values={selectedIds}
      onChange={onChange}
    />
  );
}
