"use client";

import { EntityIcon } from "@/shared/ui/entity-icon";
import { Tag } from "@/shared/ui/tag";

import { useCategories } from "../hooks/use-categories";

export function CategoryTag({ id }: { id: string | null }) {
  const category = useCategories().find((item) => item.id === id);
  if (!category) return null;

  return (
    <Tag icon={<EntityIcon icon={category.icon} className="size-4" />}>
      {category.name}
    </Tag>
  );
}
