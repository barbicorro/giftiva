"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveEventAction } from "../actions/events.actions";

export const useSaveEvent = (id: string | null) =>
  useActionMutation((form: FormData) => saveEventAction(id, form), {
    success: () => ({
      text: id ? "Se guardaron los cambios." : "Se agregó el evento.",
    }),
  });
