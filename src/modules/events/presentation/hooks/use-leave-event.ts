"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { leaveEventAction } from "../actions/events.actions";

export const useLeaveEvent = () =>
  useActionMutation(leaveEventAction, {
    success: () => ({ text: "Saliste del evento." }),
  });
