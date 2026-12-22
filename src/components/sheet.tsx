"use client";

import { type FormEvent, type ReactNode, useLayoutEffect, useRef } from "react";

import type { Result } from "@/lib/validation";

import { FormError } from "./form-error";
import { useSave } from "./use-save";

/**
 * Una hoja con un formulario. Existe solo mientras está abierta. Guardar va
 * arriba para que el teclado del celular no lo tape.
 */
export function Sheet({
  title,
  note,
  busy = false,
  onSave,
  onClose,
  children,
}: {
  title: string;
  note?: string;
  /** Hay otra acción en curso, como borrar: no se puede guardar ni cerrar. */
  busy?: boolean;
  onSave: (form: FormData) => Promise<Result<null>>;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { error, pending, save } = useSave();
  const locked = pending || busy;

  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    element?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    return () => element?.close();
  }, []);

  // onSubmit y no `action`: React vacía el formulario después de una acción,
  // y si algo falla hay que conservar lo escrito.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    save(() => onSave(form), onClose);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="hoja"
      className="sheet"
      onCancel={(event) => {
        event.preventDefault();
        if (!locked) onClose();
      }}
      // Algunos navegadores cierran con el segundo Escape sin preguntar.
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex h-full flex-col sm:h-auto sm:max-h-[90dvh]"
      >
        <div aria-hidden="true" className="sheet-ribbon" />
        <div className="flex flex-none items-center justify-between px-5 pt-3">
          <button
            type="button"
            className="btn-text"
            onClick={onClose}
            disabled={locked}
          >
            Cancelar
          </button>
          <button className="btn-save" disabled={locked}>
            {pending ? "Guardando…" : "Guardar"}
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pt-3.5 pb-[calc(1.75rem+env(safe-area-inset-bottom))]">
          <div>
            <h2 id="hoja" className="font-display text-[2rem] leading-[1.1]">
              {title}
            </h2>
            {note && <p className="mt-2">{note}</p>}
          </div>
          <FormError message={error} />
          {children}
        </div>
      </form>
    </dialog>
  );
}
