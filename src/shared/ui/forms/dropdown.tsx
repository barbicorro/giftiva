"use client";

import { type ReactNode, useId } from "react";

import { useDropdown } from "@/shared/hooks/use-dropdown";
import { ToggleChevron } from "@/shared/ui/display/toggle-chevron";

type DropdownProps = {
  label: string;
  value: ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
};

/** Un botón que muestra lo elegido y abre la lista de opciones. */
export function Dropdown({ label, value, children }: DropdownProps) {
  const { root, trigger, panel, open, setOpen, close } = useDropdown();
  const panelId = useId();

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="flex min-h-13 w-full items-center gap-2 rounded-control border-2 border-line bg-white px-4 text-left text-base hover:border-ink-soft aria-expanded:border-ink"
      >
        <span className="sr-only">{label}:</span>
        <span className="flex min-w-0 flex-1 items-center gap-2">{value}</span>
        <ToggleChevron open={open} />
      </button>
      {/* Oculto y no desmontado: lo elegido viaja con el formulario. */}
      <div
        ref={panel}
        id={panelId}
        hidden={!open}
        className="absolute top-full left-0 z-20 scroll-mb-24 sm:scroll-mb-4 mt-1.5 max-h-76 w-max max-w-[calc(100vw-2.5rem)] min-w-full overflow-y-auto rounded-control border-2 border-line bg-white p-1.5 shadow-xl"
      >
        {typeof children === "function" ? children(close) : children}
      </div>
    </div>
  );
}
