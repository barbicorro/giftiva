"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { deleteGiftAction } from "../actions/gifts.actions";

export const useDeleteGift = () =>
  useActionMutation(deleteGiftAction, {
    success: () => ({ text: "Se borró el regalo." }),
  });
