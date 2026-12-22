"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { queryKeys } from "@/shared/tanstack-query/query-keys";

import { saveSettingsAction } from "../actions/users.actions";

export const useSaveSettings = () =>
  useActionMutation(saveSettingsAction, [queryKeys.users()]);
