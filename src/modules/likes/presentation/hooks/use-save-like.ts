"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveLikeAction } from "../actions/likes.actions";

export const useSaveLike = (id: string | null) =>
  useActionMutation((form: FormData) => saveLikeAction(id, form), {
    success: () => ({
      text: id ? "Se guardaron los cambios." : "Se agregó a lo que te gusta.",
    }),
  });
