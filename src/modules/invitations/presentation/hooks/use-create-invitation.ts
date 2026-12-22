"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { invitationPath } from "../../invitations.routes";
import { createInvitationAction } from "../actions/invitations.actions";

export function useCreateInvitation() {
  const { data: code, ...mutation } = useActionMutation(
    createInvitationAction,
    { refreshes: false },
  );
  const link = code && `${window.location.origin}${invitationPath(code)}`;
  return { ...mutation, link };
}
