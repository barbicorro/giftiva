"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { deleteLikeAction } from "../actions/likes.actions";

export const useDeleteLike = () =>
  useActionMutation(deleteLikeAction, {
    success: () => ({ text: "Se borró de lo que te gusta." }),
  });
