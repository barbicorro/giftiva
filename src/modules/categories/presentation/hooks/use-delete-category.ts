"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { queryKeys } from "@/shared/lib/query-keys";

import { deleteCategoryAction } from "../actions/categories.actions";

/** Sus regalos quedan sin categoría, en todas las listas. */
export const useDeleteCategory = () =>
  useActionMutation(deleteCategoryAction, [
    queryKeys.categories(),
    queryKeys.allGifts(),
  ]);
