"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { queryKeys } from "@/shared/tanstack-query/query-keys";

import { deleteGiftAction } from "../actions/gifts.actions";

export const useDeleteGift = (ownerId: string) =>
  useActionMutation(deleteGiftAction, [
    queryKeys.gifts(ownerId),
    queryKeys.feed(),
  ]);
