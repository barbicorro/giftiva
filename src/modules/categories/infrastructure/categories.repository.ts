import type { SupabaseClient } from "@supabase/supabase-js";

import { deserializeIcon } from "@/core/icons/icon";
import { readRows, writeRow } from "@/core/lib/supabase/query";

import type { CategoriesRepository } from "../domain/categories-repository.interface";
import {
  CATEGORY_COLUMNS,
  type CategoryRow,
  toCategory,
  toCategoryRow,
} from "./categories.model";

const TABLE = "categories";

export function createCategoriesRepository(
  db: SupabaseClient,
): CategoriesRepository {
  const table = () => db.from(TABLE);

  return {
    async findAll() {
      const rows = await readRows<CategoryRow>(
        table().select(CATEGORY_COLUMNS).order("name"),
      );
      return rows.map(toCategory);
    },

    async findIcon(id) {
      const [row] = await readRows<Pick<CategoryRow, "icon">>(
        table().select("icon").eq("id", id),
      );
      return deserializeIcon(row?.icon ?? null);
    },

    create: (input) =>
      writeRow(db, () => table().insert(toCategoryRow(input)).select("id")),
    update: (id, input) =>
      writeRow(db, () =>
        table().update(toCategoryRow(input)).eq("id", id).select("id"),
      ),
    delete: (id) =>
      writeRow(db, () => table().delete().eq("id", id).select("id")),
  };
}
