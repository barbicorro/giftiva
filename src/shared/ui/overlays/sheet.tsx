"use client";

import { X } from "lucide-react";
import { type ReactNode, useId } from "react";

import type { ActionMutation } from "@/shared/hooks/use-action-mutation";
import { submitForm } from "@/shared/hooks/use-action-mutation";
import { useModalDialog } from "@/shared/hooks/use-modal-dialog";
import { useTheme } from "@/shared/theme/theme-context";
import { Button } from "@/shared/ui/actions/button";
import {
  DeleteButton,
  type DeleteButtonProps,
} from "@/shared/ui/actions/delete-button";
import { IconButton } from "@/shared/ui/actions/icon-button";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper";
import { FormError } from "@/shared/ui/forms/form-error";
import { Title } from "@/shared/ui/layout/title";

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

/** Una hoja con un formulario. Existe solo mientras está abierta. */
export function Sheet(props: SheetProps) {
  const { title, note, save, removal, onClose, onSaved, children } = props;
  const locked = save.isPending || Boolean(removal?.mutation.isPending);
  const { props: dialog, close } = useModalDialog({ locked, onClose });
  const handleClose = () => void close();
  const titleId = useId();
  const theme = useTheme();

  return (
    <dialog {...dialog} aria-labelledby={titleId} className="sheet">
      <form
        onSubmit={submitForm(save, () => void close(onSaved))}
        className="flex h-full flex-col sm:h-auto sm:max-h-[90dvh]"
      >
        <div className="relative h-9 flex-none">
          <WrappingPaper theme={theme} scale={0.5} />
        </div>
        <SheetHeader
          titleId={titleId}
          title={title}
          locked={locked}
          onClose={handleClose}
        />
        <div className="relative flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pt-1 pb-6">
          {note && <p>{note}</p>}
          {children}
          {removal && (
            <RemoveButton
              removal={removal}
              locked={locked}
              onDone={handleClose}
            />
          )}
        </div>
        <SheetActions
          locked={locked}
          pending={save.isPending}
          error={save.error}
          onClose={handleClose}
        />
      </form>
    </dialog>
  );
}

type SheetHeaderProps = {
  titleId: string;
  title: string;
  locked: boolean;
  onClose: () => void;
};

function SheetHeader({ titleId, title, locked, onClose }: SheetHeaderProps) {
  return (
    <div className="flex flex-none items-start justify-between gap-3 px-5 pt-4 pb-3">
      <Title as="h2" id={titleId} className="pt-1">
        {title}
      </Title>
      <IconButton
        label="Cerrar"
        icon={X}
        className="-mr-2.5"
        onClick={onClose}
        disabled={locked}
      />
    </div>
  );
}

type SheetActionsProps = {
  locked: boolean;
  pending: boolean;
  error: string | null;
  onClose: () => void;
};

function SheetActions(props: SheetActionsProps) {
  const { locked, pending, error, onClose } = props;

  return (
    <div className="flex flex-none flex-col gap-3 border-t border-line/30 px-5 pt-3 pb-[calc(--spacing(3)+var(--gesture-bar))]">
      <FormError message={error} />
      <div className="grid grid-cols-2 gap-3 sm:flex sm:justify-end">
        <Button variant="secondary" onClick={onClose} disabled={locked}>
          Cancelar
        </Button>
        <Button type="submit" disabled={locked}>
          {pending ? "Guardando…" : "Guardar"}
        </Button>
      </div>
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
