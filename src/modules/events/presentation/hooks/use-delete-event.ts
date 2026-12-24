"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { deleteEventAction } from "../actions/events.actions";

export const useDeleteEvent = () =>
  useActionMutation(deleteEventAction, {
    success: () => ({ text: "Se borró el evento." }),
  });
