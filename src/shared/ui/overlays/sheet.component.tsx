"use client";

import { type ReactNode, useId } from "react";

import type { ActionMutation } from "@/shared/hooks/use-action-mutation";
import { submitForm } from "@/shared/hooks/use-action-mutation";
import { useModalDialog } from "@/shared/hooks/use-modal-dialog";
import { useTheme } from "@/shared/theme/theme-context";
import { Button } from "@/shared/ui/actions/button.component";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper.component";
import { FormActions } from "@/shared/ui/forms/form-actions.component";
import { Title } from "@/shared/ui/layout/title.component";

import {
  DeleteButton,
  type DeleteButtonProps,
} from "./delete-button.component";
import { PanelFooter } from "./panel-footer.component";
import { PanelHeader } from "./panel-header.component";

type Removal = Pick<DeleteButtonProps, "item" | "action" | "note"> & {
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
  children: ReactNode;
};

/** Una hoja con un formulario. Existe solo mientras está abierta. */
export function Sheet(props: SheetProps) {
  const { title, note, save, removal, onClose, children } = props;
  const locked = save.isPending || Boolean(removal?.mutation.isPending);
  const { props: dialog, close } = useModalDialog({ locked, onClose });
  const handleClose = () => void close();
  const titleId = useId();
  const theme = useTheme();

  return (
    <dialog {...dialog} aria-labelledby={titleId} className="sheet">
      <form
        onSubmit={submitForm(save, handleClose)}
        className="flex h-full flex-col sm:h-auto sm:max-h-[90dvh]"
      >
        <div className="relative h-9 flex-none">
          <WrappingPaper theme={theme} scale={0.5} />
        </div>
        <PanelHeader disabled={locked} onClose={handleClose} className="pb-3">
          <Title as="h2" id={titleId} className="pt-1">
            {title}
          </Title>
        </PanelHeader>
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
        <PanelFooter>
          <FormActions
            error={save.error}
            isPending={save.isPending}
            disabled={locked}
            className="sm:justify-end"
            cancel={
              <Button
                variant="secondary"
                onClick={handleClose}
                disabled={locked}
              >
                Cancelar
              </Button>
            }
          />
        </PanelFooter>
      </form>
    </dialog>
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
