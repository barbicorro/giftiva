"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";
import { invitationPath } from "@/shared/lib/routes";

import { createInvitationAction } from "../actions/invitations.actions";

export function useCreateInvitation() {
  const { data: code, ...mutation } = useActionMutation(
    createInvitationAction,
    [],
  );
  const link = code && `${window.location.origin}${invitationPath(code)}`;
  return { ...mutation, link };
}
