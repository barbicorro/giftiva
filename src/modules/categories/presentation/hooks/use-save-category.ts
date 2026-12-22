"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { queryKeys } from "@/shared/lib/query-keys";

import { saveCategoryAction } from "../actions/categories.actions";

export const useSaveCategory = (id: string | null) =>
  useActionMutation(
    (form: FormData) => saveCategoryAction(id, form),
    [queryKeys.categories()],
  );
