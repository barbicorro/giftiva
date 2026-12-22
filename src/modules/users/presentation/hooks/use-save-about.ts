"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { queryKeys } from "@/shared/tanstack-query/query-keys";

import { saveAboutAction } from "../actions/users.actions";

export const useSaveAbout = () =>
  useActionMutation(saveAboutAction, [queryKeys.users()]);
