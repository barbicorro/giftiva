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

/** Si lo abrió una opción de un menú, que ya se cerró, el foco vuelve a su botón. */
function menuButtonOf(opener: Element | null): HTMLElement | null {
  const menu = opener?.closest("dialog");
  if (!menu?.id) return null;
  return document.querySelector(`[aria-controls="${CSS.escape(menu.id)}"]`);
}

/** Un `<dialog>` que existe solo mientras está abierto. */
export function useModalDialog({ locked = false, onClose }: ModalDialog) {
  const ref = useRef<HTMLDialogElement>(null);
  const isDone = useRef(false);

  /** Dos "atrás" seguidos lo cierran dos veces, y se avisa una sola. */
  function finish() {
    if (isDone.current) return;
    isDone.current = true;
    onClose();
  }

  useLayoutEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    isDone.current = false;
    dialog?.showModal();
    const field = window.matchMedia(HAS_KEYBOARD).matches
      ? dialog?.querySelector<HTMLElement>("[data-autofocus]")
      : dialog;
    field?.focus();
    return () => {
      dialog?.close();
      if (document.activeElement === document.body)
        menuButtonOf(opener)?.focus();
    };
  }, []);

  /** Espera a que termine la animación de salida, si el diálogo tiene una. */
  async function close() {
    const dialog = ref.current;
    if (dialog && (await playExit(dialog))) finish();
  }

  const props = {
    ref,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      // Cerrar el selector de archivos también dispara `cancel`, y sube hasta acá.
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      if (!locked) void close();
    },
    // Chrome cierra con el segundo "atrás" o Escape sin preguntar.
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (event.currentTarget.open) return;
      if (locked) event.currentTarget.showModal();
      else finish();
    },
  };

  return { props, close };
}
