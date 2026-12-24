"use client";

import { Button } from "@/shared/ui/actions/button.component";
import { FormError } from "@/shared/ui/forms/form-error.component";

import { Dialog } from "./dialog.component";

type ConfirmDialogProps = {
  title: string;
  note: string;
  confirmLabel: string;
  pendingLabel: string;
  isPending: boolean;
  error: string | null;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmDialog(props: ConfirmDialogProps) {
  const { title, note, isPending, error, onClose } = props;

  return (
    <Dialog title={title} note={note} locked={isPending} onClose={onClose}>
      <FormError message={error} />
      <ConfirmActions {...props} />
    </Dialog>
  );
}

function ConfirmActions(props: ConfirmDialogProps) {
  const { confirmLabel, pendingLabel, isPending, onConfirm, onClose } = props;

  return (
    <div className="mt-1 grid grid-cols-2 gap-3">
      <Button variant="secondary" disabled={isPending} onClick={onClose}>
        Cancelar
      </Button>
      <Button variant="danger" disabled={isPending} onClick={onConfirm}>
        {isPending ? pendingLabel : confirmLabel}
      </Button>
    </div>
  );
}
