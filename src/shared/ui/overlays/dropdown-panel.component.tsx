import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cx } from "@/shared/styles/cx";
import { IconButton } from "@/shared/ui/actions/icon-button.component";
import { Title } from "@/shared/ui/layout/title.component";

type DropdownPanelProps = ComponentProps<"dialog"> & {
  title: string;
  onDismiss: () => void;
  /** Queda fijo abajo de la lista. */
  footer?: ReactNode;
};

/** Lo que abre `useDropdown`. El título y la cruz son solo de la hoja del celular. */
export function DropdownPanel(props: DropdownPanelProps) {
  const { title, onDismiss, footer, className, children, ...dialog } = props;

  return (
    <dialog
      {...dialog}
      aria-label={title}
      className={cx(
        "dropdown flex-col open:flex md:absolute md:top-full md:z-30 md:m-0 md:max-h-96 md:rounded-card md:border md:border-line/40 md:shadow-xl",
        className,
      )}
    >
      <div className="flex flex-none items-start justify-between gap-3 px-5 pt-4 pb-2 md:hidden">
        <Title as="p" variant="subtitle" className="line-clamp-2 pt-2.5">
          {title}
        </Title>
        <IconButton
          label="Cerrar"
          icon={X}
          className="-mr-2.5"
          onClick={onDismiss}
        />
      </div>
      <div className="min-h-0 overflow-y-auto overscroll-contain px-3 pb-[calc(--spacing(4)+var(--gesture-bar))] md:p-1.5">
        {children}
      </div>
      {footer}
    </dialog>
  );
}
