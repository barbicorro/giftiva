import type { SubmitEvent } from "react";

import type { ActionMutation } from "@/shared/hooks/use-action-mutation";

/**
 * Para `onSubmit`, y no `action`: React vacía el formulario después de una
 * acción, y si algo falla hay que conservar lo escrito.
 */
export const submitForm =
  (mutation: ActionMutation<FormData>, onSuccess: () => void) =>
  (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Una hoja puede abrirse desde otra, y no tiene que guardar las dos.
    event.stopPropagation();
    mutation.mutate(new FormData(event.currentTarget), { onSuccess });
  };
