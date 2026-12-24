"use client";

import {
  type SyntheticEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { playExit } from "./play-exit";

/** El `md` de Tailwind: debajo de esto la lista es una hoja. */
const PHONE = "(width < 48rem)";
const SCREEN_MARGIN = 8;

/** Lo corre si no entra a la izquierda de la pantalla. */
function keepOnScreen(panel: HTMLElement) {
  panel.style.translate = "";
  const hidden = SCREEN_MARGIN - panel.getBoundingClientRect().left;
  if (hidden > 0) panel.style.translate = `${hidden}px`;
}

function show(panel: HTMLDialogElement) {
  if (window.matchMedia(PHONE).matches) {
    panel.style.translate = "";
    panel.showModal();
  } else {
    panel.show();
    keepOnScreen(panel);
    panel.scrollIntoView({ block: "nearest" });
  }
  panel.querySelector<HTMLElement>(":checked")?.focus();
}

async function hide(panel: HTMLDialogElement) {
  if (!(await playExit(panel))) return;
  panel.close();
  delete panel.dataset.closing;
}

/**
 * Una lista que se abre con un botón. En el celular es una hoja que sube desde
 * abajo y en una pantalla grande va pegada al botón. Se cierra al tocar afuera,
 * con Escape o con el "atrás" del teléfono.
 */
export function useDropdown() {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    if (panel.current?.open) void hide(panel.current);
  }, []);

  function toggle() {
    if (open) return close();
    if (!panel.current || panel.current.open) return undefined;
    show(panel.current);
    return setOpen(true);
  }

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = ({ target }: PointerEvent) => {
      const isInside = target instanceof Node && root.current?.contains(target);
      // Lo oscuro de atrás de la hoja también cuenta como la hoja.
      if (!isInside || target === panel.current) close();
    };
    // En el documento: Safari no le da foco a una casilla al tocarla.
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Sin esto, Escape también cierra la hoja que lo contiene.
      event.preventDefault();
      close();
    };
    // Al girar el teléfono puede cambiar de forma.
    const phone = window.matchMedia(PHONE);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    phone.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      phone.removeEventListener("change", close);
    };
  }, [open, close]);

  const dialog = {
    ref: panel,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      event.preventDefault();
      // React se lo pasaría también a la hoja que lo contiene.
      event.stopPropagation();
      close();
    },
    // El navegador lo puede cerrar sin preguntar.
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      event.stopPropagation();
      setOpen(false);
    },
  };

  return { root, dialog, open, toggle, close };
}
