"use client";

import { type ReactNode, useId } from "react";

import { useModalDialog } from "@/shared/hooks/use-modal-dialog";

type DialogProps = {
  title: string;
  note: string;
  /** Mientras algo se guarda, no se puede cerrar. */
  locked?: boolean;
  onClose: () => void;
  children: ReactNode;
};

/** Un cuadro chico en el medio de la pantalla. Para cargar datos está `Sheet`. */
export function Dialog(props: DialogProps) {
  const { title, note, locked, onClose, children } = props;
  const dialog = useModalDialog({ locked, onClose });
  const titleId = useId();

  return (
    <dialog {...dialog} aria-labelledby={titleId} className="dialog">
      <h2 id={titleId} className="font-display text-title wrap-anywhere">
        {title}
      </h2>
      <p className="mt-2 mb-5 text-ink-soft">{note}</p>
      {children}
    </dialog>
  );
}
