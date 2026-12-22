import type { SupabaseClient } from "@supabase/supabase-js";

import { createImageStore } from "@/core/images/supabase-image-store";

import { deleteCategory } from "./application/commands/delete-category.command";
import {
  saveCategory,
  type SaveCategoryInput,
} from "./application/commands/save-category.command";
import { listCategories } from "./application/queries/list-categories.query";
import { createCategoriesRepository } from "./infrastructure/categories.repository";

export function createCategoriesModule(db: SupabaseClient) {
  const categories = createCategoriesRepository(db);
  const images = createImageStore(db);

  return {
    listCategories: () => listCategories({ categories }),
    saveCategory: (input: SaveCategoryInput) =>
      saveCategory({ categories, images }, input),
    deleteCategory: (id: string) => deleteCategory({ categories, images }, id),
  };
}
