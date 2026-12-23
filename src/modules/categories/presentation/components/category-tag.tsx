"use client";

import { Shapes } from "lucide-react";

import { EntityIcon } from "@/shared/ui/display/entity-icon";
import { Tag } from "@/shared/ui/display/tag";

import { useCategories } from "../hooks/use-categories";

type CategoryTagProps = {
  id: string | null;
  /** Lo que se lee si no tiene. Sin esto no se dibuja nada. */
  fallback?: string;
};

export function CategoryTag({ id, fallback }: CategoryTagProps) {
  const category = useCategories().find((item) => item.id === id);
  if (!category) {
    if (!fallback) return null;
    return (
      <Tag icon={<Shapes aria-hidden="true" className="size-3.5 flex-none" />}>
        {fallback}
      </Tag>
    );
  }

  return (
    <Tag icon={<EntityIcon icon={category.icon} className="size-3.5" />}>
      {category.name}
    </Tag>
  );
}
