"use client";

import { queryKeys } from "@/core/tanstack-query/query-keys";
import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { deleteLikeAction } from "../actions/likes.actions";

export const useDeleteLike = (ownerId: string) =>
  useActionMutation(deleteLikeAction, [queryKeys.likes(ownerId)]);
