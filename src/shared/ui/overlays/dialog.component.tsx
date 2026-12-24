"use client";

import { type ReactNode, useId } from "react";

import { useModalDialog } from "@/shared/hooks/use-modal-dialog";
import { Title } from "@/shared/ui/layout/title.component";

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
  const { props: dialog } = useModalDialog({ locked, onClose });
  const titleId = useId();
  const noteId = useId();

  return (
    <dialog
      {...dialog}
      aria-labelledby={titleId}
      aria-describedby={noteId}
      className="dialog"
    >
      <Title as="h2" id={titleId}>
        {title}
      </Title>
      <p id={noteId} className="mt-2 mb-5 text-ink-soft">
        {note}
      </p>
      {children}
    </dialog>
  );
}
