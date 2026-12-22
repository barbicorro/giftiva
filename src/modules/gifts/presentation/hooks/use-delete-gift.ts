"use client";

import { queryKeys } from "@/core/tanstack-query/query-keys";
import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { deleteGiftAction } from "../actions/gifts.actions";

export const useDeleteGift = (ownerId: string) =>
  useActionMutation(deleteGiftAction, [
    queryKeys.gifts(ownerId),
    queryKeys.feed(),
  ]);
