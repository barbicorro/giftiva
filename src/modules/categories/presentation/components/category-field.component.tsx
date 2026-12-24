"use client";

import { Select } from "@/shared/ui/forms/select.component";

import { useCategories } from "../hooks/use-categories";
import { toOption } from "../to-option";

const NONE = { value: "", label: "Sin categoría" };

type CategoryFieldProps = { defaultValue: string | null };

export function CategoryField({ defaultValue }: CategoryFieldProps) {
  return (
    <Select
      label="Categoría"
      name="category_id"
      options={[NONE, ...useCategories().map(toOption)]}
      defaultValue={defaultValue ?? NONE.value}
    />
  );
}
