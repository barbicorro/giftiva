"use client";

import { useActionMutation } from "@/shared/hooks/use-action-mutation";

import { PEOPLE_PATH } from "../../users.routes";
import { removeFriendAction } from "../actions/users.actions";

export const useRemoveFriend = () =>
  useActionMutation(removeFriendAction, {
    // Refrescar acá pediría el perfil de alguien que ya no se puede ver.
    refreshes: false,
    // Una carga completa borra lo guardado de esa persona en el navegador.
    onSuccess: () => window.location.assign(PEOPLE_PATH),
  });
