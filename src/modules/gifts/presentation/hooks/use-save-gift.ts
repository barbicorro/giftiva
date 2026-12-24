"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import type { Notice } from "@/shared/ui/overlays/toast.component";

import { saveGiftAction } from "../actions/gifts.actions";

export const useSaveGift = (
  ownerId: string,
  id: string | null,
  notice: Notice,
) =>
  useActionMutation((form: FormData) => saveGiftAction(id, ownerId, form), {
    success: () => notice,
  });
