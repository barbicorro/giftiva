"use client";

import { type ReactNode, useId } from "react";

import type { ActionMutation } from "@/shared/hooks/use-action-mutation";
import { submitForm } from "@/shared/hooks/use-action-mutation";
import { useModalDialog } from "@/shared/hooks/use-modal-dialog";
import { Button } from "@/shared/ui/actions/button";
import {
  DeleteButton,
  type DeleteButtonProps,
} from "@/shared/ui/actions/delete-button";
import { FormError } from "@/shared/ui/forms/form-error";

type Removal = Pick<DeleteButtonProps, "item" | "label" | "note"> & {
  id: string;
  mutation: ActionMutation<string>;
};

type SheetProps = {
  title: string;
  note?: string;
  save: ActionMutation<FormData>;
  /** Solo al editar algo que ya existe. */
  removal?: Removal;
  onClose: () => void;
  /** Si hay que hacer algo distinto que cerrar. */
  onSaved?: () => void;
  children: ReactNode;
};

/**
 * Una hoja con un formulario. Existe solo mientras está abierta. Guardar va
 * arriba para que el teclado del celular no lo tape.
 */
export function Sheet(props: SheetProps) {
  const { save, removal, onClose, onSaved, children, ...heading } = props;
  const locked = save.isPending || Boolean(removal?.mutation.isPending);
  const dialog = useModalDialog({ locked, onClose });
  const titleId = useId();

  return (
    <dialog {...dialog} aria-labelledby={titleId} className="sheet">
      <form
        onSubmit={submitForm(save, onSaved ?? onClose)}
        className="flex h-full flex-col sm:h-auto sm:max-h-[90dvh]"
      >
        <div aria-hidden="true" className="dotted-ribbon" />
        <SheetActions
          locked={locked}
          pending={save.isPending}
          onClose={onClose}
        />
        <SheetBody {...heading} titleId={titleId} error={save.error}>
          {children}
          {removal && (
            <RemoveButton removal={removal} locked={locked} onDone={onClose} />
          )}
        </SheetBody>
      </form>
    </dialog>
  );
}

type SheetActionsProps = {
  locked: boolean;
  pending: boolean;
  onClose: () => void;
};

function SheetActions({ locked, pending, onClose }: SheetActionsProps) {
  return (
    <div className="flex flex-none items-center justify-between px-5 pt-3">
      <Button
        variant="ghost"
        className="-ml-3 px-3"
        onClick={onClose}
        disabled={locked}
      >
        Cancelar
      </Button>
      <Button type="submit" disabled={locked}>
        {pending ? "Guardando…" : "Guardar"}
      </Button>
    </div>
  );
}

type SheetBodyProps = {
  titleId: string;
  title: string;
  note?: string;
  error: string | null;
  children: ReactNode;
};

function SheetBody({ titleId, title, note, error, children }: SheetBodyProps) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pt-3.5 pb-[calc(1.75rem+env(safe-area-inset-bottom))]">
      <div>
        <h2 id={titleId} className="font-display text-heading">
          {title}
        </h2>
        {note && <p className="mt-2">{note}</p>}
      </div>
      <FormError message={error} />
      {children}
    </div>
  );
}

type RemoveButtonProps = {
  removal: Removal;
  locked: boolean;
  onDone: () => void;
};

function RemoveButton({ removal, locked, onDone }: RemoveButtonProps) {
  const { id, mutation, ...text } = removal;

  return (
    <DeleteButton
      {...text}
      disabled={locked}
      isPending={mutation.isPending}
      error={mutation.error}
      onDelete={() => mutation.mutate(id, { onSuccess: onDone })}
    />
  );
}
