"use client";

import { type MouseEvent, useState } from "react";
import { createPortal } from "react-dom";

import { Select } from "@/shared/ui/select";

import { useCategories } from "../hooks/use-categories";
import { CategoryForm } from "./category-form";
import { toOption } from "./to-option";

const NONE = { value: "", label: "Sin categoría" };

type CategoryFieldProps = { defaultValue: string | null };

export function CategoryField({ defaultValue }: CategoryFieldProps) {
  const categories = useCategories();
  // La hoja nueva va afuera de la que está abierta: un formulario no puede
  // estar adentro de otro.
  const [outside, setOutside] = useState<Element | null>(null);

  const open = (event: MouseEvent) =>
    setOutside(event.currentTarget.closest("dialog")?.parentElement ?? null);

  return (
    <>
      <Select
        label="Categoría"
        name="category_id"
        options={[NONE, ...categories.map(toOption)]}
        defaultValue={defaultValue ?? NONE.value}
        action={{ label: "Nueva categoría", onClick: open }}
      />
      {outside &&
        createPortal(
          <CategoryForm category={null} onClose={() => setOutside(null)} />,
          outside,
        )}
    </>
  );
}
