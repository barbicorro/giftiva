"use client";

import { EntityIcon } from "@/shared/ui/display/entity-icon";
import { Tag } from "@/shared/ui/display/tag";

import { useCategories } from "../hooks/use-categories";

export function CategoryTag({ id }: { id: string | null }) {
  const category = useCategories().find((item) => item.id === id);
  if (!category) return null;

  return (
    <Tag filled icon={<EntityIcon icon={category.icon} className="size-4" />}>
      {category.name}
    </Tag>
  );
}
