import { deserializeIcon } from "@/core/icon";
import type { Tables } from "@/core/supabase/database.types";

import type { Category } from "../domain/category.entity";

export type CategoryRow = Pick<Tables<"categories">, "id" | "name" | "icon">;

export const CATEGORY_COLUMNS = "id, name, icon";

export const toCategory = ({ id, name, icon }: CategoryRow): Category => ({
  id,
  name,
  icon: deserializeIcon(icon),
});
