"use client";

import { type Query, useMutation, useQueryClient } from "@tanstack/react-query";
import type { SubmitEvent } from "react";

import type { Result } from "@/core/result";
import { useToast } from "@/shared/ui/overlays/toast-provider.component";
import type { Notice } from "@/shared/ui/overlays/toast.component";

const CONNECTION_ERROR =
  "No se pudo hacer, revisá tu conexión y probá de nuevo";
const SAVE_ERROR =
  "No se pudo guardar, revisá tu conexión o copiá lo que escribiste y recargá la página";

class ActionError extends Error {}

export type ActionMutation<Input, Output = null> = {
  /** Lo que devolvió la última vez que salió bien. */
  data: Output | null;
  error: string | null;
  isPending: boolean;
  /** Cuándo se pidió por última vez. */
  submittedAt: number;
  mutate: (input: Input, options?: { onSuccess?: () => void }) => void;
};

function messageOf(error: Error | null, input: unknown): string | null {
  if (!error) return null;
  if (error instanceof ActionError) return error.message;
  return input instanceof FormData ? SAVE_ERROR : CONNECTION_ERROR;
}

type Options<Input> = {
  /** El aviso de que salió bien. Sin esto, tiene que notarse de otra forma. */
  success?: (input: Input) => Notice;
  /** Falso cuando la acción no cambia nada de lo que se ve. */
  refreshes?: boolean;
  /** Corre aunque el componente ya no esté, a diferencia del de `mutate`. */
  onSuccess?: () => void;
};

/** Guardar no cambia lo que es de afuera, y esperarlo dejaría el botón trabado. */
const isOurs = ({ meta }: Query) => !meta?.isExternal;

/**
 * Ejecuta una server action y refresca lo que está en pantalla antes de avisar
 * que terminó. Lo demás se vuelve a pedir al mostrarse, así ningún módulo
 * necesita saber qué datos tiene otro.
 */
export function useActionMutation<Input = void, Output = null>(
  action: (input: Input) => Promise<Result<Output>>,
  { success, refreshes = true, onSuccess }: Options<Input> = {},
): ActionMutation<Input, Output> {
  const client = useQueryClient();
  const showToast = useToast();
  const { data, error, variables, isPending, submittedAt, mutate } =
    useMutation({
      mutationFn: async (input: Input) => {
        const result = await action(input);
        if (!result.ok) throw new ActionError(result.error);
        return result.data;
      },
      onSuccess: () => onSuccess?.(),
      onSettled: async (_data, failure, input) => {
        const refreshed = refreshes
          ? client.invalidateQueries({ predicate: isOurs })
          : undefined;
        // Un error se muestra ya, sin esperar a que la lista se actualice.
        if (failure) return;
        await refreshed;
        if (success) showToast(success(input));
      },
    });

  return {
    data: data ?? null,
    error: messageOf(error, variables),
    isPending,
    submittedAt,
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
