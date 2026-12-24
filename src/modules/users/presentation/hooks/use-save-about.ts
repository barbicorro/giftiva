"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveAboutAction } from "../actions/users.actions";

export const useSaveAbout = () =>
  useActionMutation(saveAboutAction, {
    success: () => ({ text: "Se guardaron tus notas." }),
  });
