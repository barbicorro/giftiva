import type { SupabaseClient } from "@supabase/supabase-js";

import { listCategories } from "./application/queries/list-categories.query";
import { createCategoriesRepository } from "./infrastructure/categories.repository";

export function createCategoriesModule(db: SupabaseClient) {
  const categories = createCategoriesRepository(db);

  return { listCategories: () => listCategories({ categories }) };
}
