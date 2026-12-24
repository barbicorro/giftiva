"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SubmitEvent } from "react";

import type { Result } from "@/core/result";

const CONNECTION_ERROR =
  "No se pudo guardar. Revisá tu conexión. Si sigue igual, copiá lo que escribiste y recargá la página.";

class ActionError extends Error {}

export type ActionMutation<Input, Output = null> = {
  /** Lo que devolvió la última vez que salió bien. */
  data: Output | null;
  error: string | null;
  isPending: boolean;
  /** Lo que se está guardando, para mostrarlo sin esperar. */
  pending: Input | null;
  mutate: (input: Input, options?: { onSuccess?: () => void }) => void;
};

function messageOf(error: Error | null): string | null {
  if (!error) return null;
  return error instanceof ActionError ? error.message : CONNECTION_ERROR;
}

type Options = {
  /** Falso cuando la acción no cambia nada de lo que se ve. */
  refreshes?: boolean;
  /** Corre aunque el componente ya no esté, a diferencia del de `mutate`. */
  onSuccess?: () => void;
};

/**
 * Ejecuta una server action y refresca lo que está en pantalla antes de avisar
 * que terminó. Lo demás se vuelve a pedir al mostrarse, así ningún módulo
 * necesita saber qué datos tiene otro.
 */
export function useActionMutation<Input = void, Output = null>(
  action: (input: Input) => Promise<Result<Output>>,
  { refreshes = true, onSuccess }: Options = {},
): ActionMutation<Input, Output> {
  const client = useQueryClient();
  const { data, error, isPending, variables, mutate } = useMutation({
    mutationFn: async (input: Input) => {
      const result = await action(input);
      if (!result.ok) throw new ActionError(result.error);
      return result.data;
    },
    onSuccess: () => onSuccess?.(),
    onSettled: (_data, failure) => {
      if (!refreshes) return undefined;
      const refreshed = client.invalidateQueries();
      // Un error se muestra ya, sin esperar a que la lista se actualice.
      return failure ? undefined : refreshed;
    },
  });

  return {
    data: data ?? null,
    error: messageOf(error),
    isPending,
    pending: isPending ? variables : null,
    mutate: (input, options) =>
      mutate(input, { onSuccess: () => options?.onSuccess?.() }),
  };
}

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
