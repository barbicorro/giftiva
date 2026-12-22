"use client";

import { queryKeys } from "@/core/tanstack-query/query-keys";
import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveLikeAction } from "../actions/likes.actions";

export const useSaveLike = (ownerId: string, id: string | null) =>
  useActionMutation(
    (form: FormData) => saveLikeAction(id, form),
    [queryKeys.likes(ownerId)],
  );
