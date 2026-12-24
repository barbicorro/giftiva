"use client";

import { Shapes } from "lucide-react";

import { EntityIcon } from "@/shared/ui/display/entity-icon.component";
import { Tag } from "@/shared/ui/display/tag.component";

import { useCategories } from "../hooks/use-categories";

export function CategoryTag({ id }: { id: string | null }) {
  const category = useCategories().find((item) => item.id === id);
  if (!category) {
    return (
      <Tag icon={<Shapes aria-hidden="true" className="size-3.5 flex-none" />}>
        Sin categoría
      </Tag>
    );
  }

  return (
    <Tag icon={<EntityIcon icon={category.icon} className="size-3.5" />}>
      {category.name}
    </Tag>
  );
}
