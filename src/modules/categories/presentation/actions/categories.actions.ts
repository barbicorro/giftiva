"use server";

import { parseId, parseOptionalId } from "@/core/lib/forms/parse-form";
import type { Result } from "@/core/lib/result";
import { withSession } from "@/core/lib/supabase/with-session";

import { parseCategory } from "../../application/schemas/category.schema";
import { createCategoriesModule } from "../../categories.module";

export async function saveCategoryAction(
  id: string | null,
  form: FormData,
): Promise<Result<null>> {
  const target = parseOptionalId(id);
  if (!target.ok) return target;
  const input = await parseCategory(form);
  if (!input.ok) return input;

  return withSession(({ db, userId }) =>
    createCategoriesModule(db).saveCategory({
      ...input.data,
      id: target.data,
      ownerId: userId,
    }),
  );
}

export async function deleteCategoryAction(id: string): Promise<Result<null>> {
  const target = parseId(id);
  if (!target.ok) return target;

  return withSession(({ db }) =>
    createCategoriesModule(db).deleteCategory(target.data),
  );
}
