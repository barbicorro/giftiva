"use client";

import { type ReactNode, useId } from "react";

import { useDropdown } from "@/shared/hooks/use-dropdown";

import { DropdownPanel } from "./dropdown-panel.component";

type MenuProps = {
  /** Lo que lee un lector de pantalla, y el título de la hoja en el celular. */
  label: string;
  trigger: ReactNode;
  triggerClassName?: string;
  children: ReactNode;
};

/** Un botón que abre una lista corta de links y acciones. */
export function Menu(props: MenuProps) {
  const { label, trigger, triggerClassName, children } = props;
  const { root, dialog, open, toggle, close } = useDropdown();
  const panelId = useId();

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className={triggerClassName}
      >
        {trigger}
      </button>
      <DropdownPanel
        {...dialog}
        id={panelId}
        title={label}
        onDismiss={close}
        className="text-ink md:right-0 md:left-auto md:mt-2 md:w-60"
      >
        {/* Al elegir algo se cierra. El teclado también dispara este clic. */}
        <div onClickCapture={close}>{children}</div>
      </DropdownPanel>
    </div>
  );
}

export const MENU_ITEM =
  "flex min-h-13 w-full items-center gap-3 rounded-lg px-3 text-left font-semibold hover:bg-paper-soft aria-[current]:text-paper md:min-h-11";
