"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const SCREEN_MARGIN = 8;

/** Lo corre si no entra a la izquierda de la pantalla. */
function keepOnScreen(panel: HTMLElement) {
  panel.style.translate = "";
  const hidden = SCREEN_MARGIN - panel.getBoundingClientRect().left;
  if (hidden > 0) panel.style.translate = `${hidden}px`;
}

/** Un panel que se abre con un botón y se cierra al tocar afuera o con Escape. */
export function useDropdown() {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.focus();
  }, []);

  useLayoutEffect(() => {
    if (open && panel.current) keepOnScreen(panel.current);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    panel.current?.scrollIntoView({ block: "nearest" });
    const closeOutside = ({ target }: PointerEvent) => {
      const isInside = target instanceof Node && root.current?.contains(target);
      if (!isInside) setOpen(false);
    };
    // En el documento: Safari no le da foco a una casilla al tocarla.
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Sin esto, Escape también cierra la hoja que lo contiene.
      event.preventDefault();
      close();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, close]);

  return { root, trigger, panel, open, setOpen, close };
}
