"use client";

import {
  type QueryKey,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import type { SubmitEvent } from "react";

import type { Result } from "@/core/lib/result";

const CONNECTION_ERROR =
  "No se pudo guardar. Revisá tu conexión. Si sigue igual, copiá lo que escribiste y recargá la página.";

class ActionError extends Error {}

export type ActionMutation<Input, Output = null> = {
  /** Lo que devolvió la última vez que salió bien. */
  data: Output | null;
  error: string | null;
  isPending: boolean;
  mutate: (input: Input, options?: { onSuccess?: () => void }) => void;
};

function messageOf(error: Error | null): string | null {
  if (!error) return null;
  return error instanceof ActionError ? error.message : CONNECTION_ERROR;
}

/** Ejecuta una server action y refresca lo que cambió antes de avisar que terminó. */
export function useActionMutation<Input = void, Output = null>(
  action: (input: Input) => Promise<Result<Output>>,
  invalidates: readonly QueryKey[],
): ActionMutation<Input, Output> {
  const client = useQueryClient();
  const { data, error, isPending, mutate } = useMutation({
    mutationFn: async (input: Input) => {
      const result = await action(input);
      if (!result.ok) throw new ActionError(result.error);
      return result.data;
    },
    onSettled: (_data, failure) => {
      const refreshed = Promise.all(
        invalidates.map((queryKey) => client.invalidateQueries({ queryKey })),
      );
      // Un error se muestra ya, sin esperar a que la lista se actualice.
      return failure ? undefined : refreshed;
    },
  });

  return {
    data: data ?? null,
    error: messageOf(error),
    isPending,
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
