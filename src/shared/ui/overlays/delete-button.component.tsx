"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/actions/button.component";

import { ConfirmDialog } from "./confirm-dialog.component";

export type DeleteButtonProps = {
  /** Lo que se borra, por su nombre. */
  item: string;
  action?: string;
  note?: string;
  disabled: boolean;
  isPending: boolean;
  error: string | null;
  onDelete: () => void;
};

export function DeleteButton(props: DeleteButtonProps) {
  const {
    item,
    action = "Eliminar",
    note = "No se puede deshacer",
    disabled,
  } = props;
  const [asking, setAsking] = useState(false);

  return (
    <div>
      <Button
        variant="danger-ghost"
        icon={Trash2}
        className="-ml-4"
        disabled={disabled}
        onClick={() => setAsking(true)}
      >
        {action}
      </Button>
      {asking && (
        <ConfirmDialog
          title={`¿Eliminar ${item}?`}
          note={note}
          confirmLabel="Eliminar"
          pendingLabel="Eliminando…"
          isPending={props.isPending}
          error={props.error}
          onConfirm={props.onDelete}
          onClose={() => setAsking(false)}
        />
      )}
    </div>
  );
}
