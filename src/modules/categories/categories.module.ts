import type { Db } from "@/core/supabase/client";

import { listCategories } from "./application/queries/list-categories.query";
import { createCategoriesRepository } from "./infrastructure/categories.repository";

export function createCategoriesModule(db: Db) {
  const categories = createCategoriesRepository(db);

  return { listCategories: () => listCategories({ categories }) };
}
