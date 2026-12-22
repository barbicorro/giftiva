"use client";

import { type SyntheticEvent, useLayoutEffect, useRef } from "react";

type ModalDialog = {
  /** Mientras algo se guarda, no se puede cerrar. */
  locked?: boolean;
  onClose: () => void;
};

/** Un `<dialog>` que existe solo mientras está abierto. */
export function useModalDialog({ locked = false, onClose }: ModalDialog) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    dialog?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    return () => dialog?.close();
  }, []);

  return {
    ref,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      // Cerrar el selector de archivos también dispara `cancel`, y sube hasta acá.
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      if (!locked) onClose();
    },
    // Algunos navegadores cierran con el segundo Escape sin preguntar.
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (!event.currentTarget.open) onClose();
    },
  };
}
