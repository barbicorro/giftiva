"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { queryKeys } from "@/shared/tanstack-query/query-keys";

import { deleteLikeAction } from "../actions/likes.actions";

export const useDeleteLike = (ownerId: string) =>
  useActionMutation(deleteLikeAction, [queryKeys.likes(ownerId)]);
