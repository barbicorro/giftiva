"use client";

import { Field, Input } from "@/shared/ui/field";
import { IconPicker } from "@/shared/ui/icon-picker";
import { Sheet } from "@/shared/ui/sheet";

import { CATEGORY_MAX_LENGTH } from "../../application/schemas/category.schema";
import type { Category } from "../../domain/category.entity";
import { useDeleteCategory } from "../hooks/use-delete-category";
import { useSaveCategory } from "../hooks/use-save-category";

type CategoryFormProps = {
  category: Category | null;
  onClose: () => void;
};

export function CategoryForm(props: CategoryFormProps) {
  const { category, onClose } = props;
  const save = useSaveCategory(category?.id ?? null);
  const remove = useDeleteCategory();

  return (
    <Sheet
      title={category ? "Editar categoría" : "Nueva categoría"}
      save={save}
      removal={
        category
          ? {
              id: category.id,
              mutation: remove,
              item: category.name,
              label: "Borrar categoría",
              note: "Se borra para todos. Sus regalos no se pierden: quedan sin categoría.",
            }
          : undefined
      }
      onClose={onClose}
    >
      <Field label="Nombre">
        <Input
          name="name"
          required
          maxLength={CATEGORY_MAX_LENGTH}
          defaultValue={category?.name}
          data-autofocus
        />
      </Field>
      <IconPicker current={category?.icon ?? null} />
    </Sheet>
  );
}
