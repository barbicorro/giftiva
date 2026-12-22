"use client";

import { queryKeys } from "@/core/tanstack-query/query-keys";
import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveSettingsAction } from "../actions/users.actions";

export const useSaveSettings = () =>
  useActionMutation(saveSettingsAction, [queryKeys.users()]);
