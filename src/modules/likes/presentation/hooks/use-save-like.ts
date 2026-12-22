"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { queryKeys } from "@/shared/tanstack-query/query-keys";

import { saveLikeAction } from "../actions/likes.actions";

export const useSaveLike = (ownerId: string, id: string | null) =>
  useActionMutation(
    (form: FormData) => saveLikeAction(id, form),
    [queryKeys.likes(ownerId)],
  );
