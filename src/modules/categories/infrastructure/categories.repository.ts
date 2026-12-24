import type { Db } from "@/core/supabase/client";
import { readRows } from "@/core/supabase/rows";

import type { CategoriesRepository } from "../domain/categories-repository.interface";
import { CATEGORY_COLUMNS, toCategory } from "./categories.model";

const TABLE = "categories";

export const createCategoriesRepository = (db: Db): CategoriesRepository => ({
  async findAll() {
    const rows = await readRows(
      db.from(TABLE).select(CATEGORY_COLUMNS).order("name"),
    );
    return rows.map(toCategory);
  },
});
