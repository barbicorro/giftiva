"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveSettingsAction } from "../actions/users.actions";

export const useSaveSettings = () =>
  useActionMutation(saveSettingsAction, {
    success: () => ({ text: "Se guardaron tus datos." }),
  });
