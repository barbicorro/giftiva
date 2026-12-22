"use client";

import { useState, useTransition } from "react";

import type { Result } from "@/lib/validation";

/** Ejecuta una acción que guarda, y muestra el error si algo falla. */
export function useSave() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function save(action: () => Promise<Result<null>>, onSaved?: () => void) {
    startTransition(async () => {
      let message: string | null = null;
      try {
        const result = await action();
        if (!result.ok) message = result.error;
      } catch {
        message = "No se pudo guardar. Revisá tu conexión. Si sigue igual, copiá lo que escribiste y recargá la página.";
      }
      startTransition(() => {
        setError(message);
        if (!message) onSaved?.();
      });
    });
  }

  return { error, pending, save };
}
