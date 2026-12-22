"use client";

import { queryKeys } from "@/core/tanstack-query/query-keys";
import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { saveAboutAction } from "../actions/users.actions";

export const useSaveAbout = () =>
  useActionMutation(saveAboutAction, [queryKeys.users()]);
