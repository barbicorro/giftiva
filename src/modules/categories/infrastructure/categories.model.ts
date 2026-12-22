import { deserializeIcon } from "@/core/icons/icon";

import type { Category } from "../domain/category.entity";

export type CategoryRow = { id: string; name: string; icon: string };

export const CATEGORY_COLUMNS = "id, name, icon";

export const toCategory = ({ id, name, icon }: CategoryRow): Category => ({
  id,
  name,
  icon: deserializeIcon(icon),
});
