"use client";

import { type ReactNode, useId } from "react";

import { useDropdown } from "@/shared/hooks/use-dropdown";

type MenuProps = {
  /** Lo que lee un lector de pantalla. */
  label: string;
  trigger: ReactNode;
  triggerClassName?: string;
  children: ReactNode;
};

/** Un botón que abre una lista corta de links y acciones. */
export function Menu(props: MenuProps) {
  const { label, trigger, triggerClassName, children } = props;
  const { root, trigger: button, panel, open, setOpen } = useDropdown();
  const panelId = useId();

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={triggerClassName}
      >
        {trigger}
      </button>
      <div
        ref={panel}
        id={panelId}
        hidden={!open}
        // Al elegir algo se cierra. El teclado también dispara este clic.
        onClickCapture={() => setOpen(false)}
        className="absolute top-full right-0 z-30 mt-2 max-h-96 w-60 overflow-y-auto rounded-card border border-line/40 bg-white p-1.5 text-ink shadow-xl"
      >
        {children}
      </div>
    </div>
  );
}

export const MENU_ITEM =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left font-semibold hover:bg-paper-soft aria-[current]:text-paper";
