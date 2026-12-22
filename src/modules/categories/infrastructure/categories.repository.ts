import type { SupabaseClient } from "@supabase/supabase-js";

import { readRows } from "@/core/lib/supabase/query";

import type { CategoriesRepository } from "../domain/categories-repository.interface";
import {
  CATEGORY_COLUMNS,
  type CategoryRow,
  toCategory,
} from "./categories.model";

const TABLE = "categories";

export const createCategoriesRepository = (
  db: SupabaseClient,
): CategoriesRepository => ({
  async findAll() {
    const rows = await readRows<CategoryRow>(
      db.from(TABLE).select(CATEGORY_COLUMNS).order("name"),
    );
    return rows.map(toCategory);
  },
});
