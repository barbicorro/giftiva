import { deserializeIcon, iconColumn } from "@/core/icons/icon";

import type { Category, CategoryInput } from "../domain/category.entity";

export type CategoryRow = {
  id: string;
  name: string;
  icon: string | null;
  created_by: string | null;
};

export const CATEGORY_COLUMNS = "id, name, icon, created_by";

export const toCategory = (row: CategoryRow): Category => ({
  id: row.id,
  name: row.name,
  icon: deserializeIcon(row.icon),
  createdBy: row.created_by,
});

export const toCategoryRow = ({ name, icon }: CategoryInput) => ({
  name,
  icon: iconColumn(icon),
});
