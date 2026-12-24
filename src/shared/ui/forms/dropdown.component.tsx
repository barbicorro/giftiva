"use client";

import { type ReactNode, useId } from "react";

import { useDropdown } from "@/shared/hooks/use-dropdown";
import { Button } from "@/shared/ui/actions/button.component";
import { ToggleChevron } from "@/shared/ui/display/toggle-chevron.component";
import { DropdownPanel } from "@/shared/ui/overlays/dropdown-panel.component";
import { PanelFooter } from "@/shared/ui/overlays/panel-footer.component";

type DropdownProps = {
  label: string;
  value: ReactNode;
  /** Se pueden elegir varias, así que hace falta avisar que se terminó. */
  isMultiple?: boolean;
  children: ReactNode | ((close: () => void) => ReactNode);
};

/** Un botón que muestra lo elegido y abre la lista de opciones. */
export function Dropdown(props: DropdownProps) {
  const { label, value, isMultiple, children } = props;
  const { root, dialog, open, toggle, close } = useDropdown();
  const panelId = useId();

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className="flex min-h-13 w-full items-center gap-2 rounded-control border-2 border-line bg-white px-4 text-left text-base hover:border-ink-soft aria-expanded:border-ink"
      >
        <span className="sr-only">{label}:</span>
        <span className="flex min-w-0 flex-1 items-center gap-2">{value}</span>
        <ToggleChevron open={open} />
      </button>
      {/* Cerrado sigue en el formulario: lo elegido se manda igual. */}
      <DropdownPanel
        {...dialog}
        id={panelId}
        title={label}
        onClose={close}
        footer={isMultiple && <DoneButton onClick={close} />}
        className="md:right-auto md:left-0 md:mt-1.5 md:w-max md:max-w-[calc(100vw-2.5rem)] md:min-w-full md:scroll-mb-4"
      >
        {typeof children === "function" ? children(close) : children}
      </DropdownPanel>
    </div>
  );
}

function DoneButton({ onClick }: { onClick: () => void }) {
  return (
    <PanelFooter className="md:hidden">
      <Button size="lg" className="w-full" onClick={onClick}>
        Listo
      </Button>
    </PanelFooter>
  );
}
