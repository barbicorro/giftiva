"use client";

import { queryKeys } from "@/core/tanstack-query/query-keys";
import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveGiftAction } from "../actions/gifts.actions";

export const useSaveGift = (ownerId: string, id: string | null) =>
  useActionMutation(
    (form: FormData) => saveGiftAction(id, ownerId, form),
    [queryKeys.gifts(ownerId), queryKeys.feed()],
  );
