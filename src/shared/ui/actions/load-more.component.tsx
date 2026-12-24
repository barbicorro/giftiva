"use client";

import { useEffect, useRef } from "react";

import type { More } from "@/shared/hooks/pages-of";
import { FormError } from "@/shared/ui/forms/form-error.component";

import { Button } from "./button.component";

/** Pide la página siguiente antes de que se llegue al final. */
const MARGIN = "600px";

const LOAD_ERROR = "No se pudo cargar más. Revisá tu conexión.";

/** Carga sola al acercarse. El botón queda para el teclado y si algo falla. */
export function LoadMore({ shown, exists, isLoading, failed, load }: More) {
  const button = useRef<HTMLButtonElement>(null);
  const latestLoad = useRef(load);

  useEffect(() => {
    latestLoad.current = load;
  });

  useEffect(() => {
    // Tras un error no insiste sola: podría repetir el pedido sin parar.
    if (!exists || !button.current || isLoading || failed) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && latestLoad.current(),
      { rootMargin: MARGIN },
    );
    observer.observe(button.current);
    return () => observer.disconnect();
  }, [exists, isLoading, failed]);

  return (
    <>
      <output className="sr-only">Se muestran {shown} resultados.</output>
      <FormError message={failed ? LOAD_ERROR : null} />
      {exists && (
        <Button
          ref={button}
          variant="secondary"
          className="mt-8 w-full"
          // No `disabled`: perdería el foco de quien lo usa con el teclado.
          aria-disabled={isLoading}
          onClick={() => !isLoading && load()}
        >
          {isLoading ? "Cargando…" : "Ver más"}
        </Button>
      )}
    </>
  );
}
