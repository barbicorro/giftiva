"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { ChipButton } from "@/shared/ui/chip";
import { EntityIcon } from "@/shared/ui/entity-icon";

import type { Category } from "../../domain/category.entity";
import { CategoryForm } from "../components/category-form";
import { useCategories } from "../hooks/use-categories";

type Editing = { category: Category | null };

/** Las que creó esta persona, que son las únicas que puede cambiar. */
export function OwnCategoriesView({ viewerId }: { viewerId: string }) {
  const own = useCategories().filter(({ createdBy }) => createdBy === viewerId);
  const [editing, setEditing] = useState<Editing | null>(null);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {own.map((category) => (
          <ChipButton
            key={category.id}
            icon={category.icon && <EntityIcon icon={category.icon} />}
            aria-label={`Editar la categoría ${category.name}`}
            onClick={() => setEditing({ category })}
          >
            {category.name}
          </ChipButton>
        ))}
        <ChipButton
          tone="dashed"
          icon={<Plus aria-hidden="true" className="size-5" />}
          onClick={() => setEditing({ category: null })}
        >
          Nueva categoría
        </ChipButton>
      </div>
      {editing && (
        <CategoryForm
          category={editing.category}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
