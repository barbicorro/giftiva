"use client";

import { type SyntheticEvent, useLayoutEffect, useRef } from "react";

import { playExit } from "./play-exit";

/** Con el dedo, dar foco a un campo abre el teclado y tapa lo que recién aparece. */
const HAS_KEYBOARD = "(pointer: fine)";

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
    const field = window.matchMedia(HAS_KEYBOARD).matches
      ? dialog?.querySelector<HTMLElement>("[data-autofocus]")
      : dialog;
    field?.focus();
    return () => dialog?.close();
  }, []);

  /** Espera a que termine la animación de salida, si el diálogo tiene una. */
  async function close() {
    const dialog = ref.current;
    if (dialog && (await playExit(dialog))) onClose();
  }

  const props = {
    ref,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      // Cerrar el selector de archivos también dispara `cancel`, y sube hasta acá.
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      if (!locked) void close();
    },
    // Algunos navegadores cierran con el segundo Escape sin preguntar.
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (!event.currentTarget.open) onClose();
    },
  };

  return { props, close };
}
