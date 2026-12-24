"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

import { ConfirmDialog } from "@/shared/ui/overlays/confirm-dialog.component";

import { Button } from "./button.component";

export type DeleteButtonProps = {
  /** Lo que se borra, por su nombre. */
  item: string;
  label: string;
  note?: string;
  disabled: boolean;
  isPending: boolean;
  error: string | null;
  onDelete: () => void;
};

export function DeleteButton(props: DeleteButtonProps) {
  const { item, label, note = "No se puede deshacer.", disabled } = props;
  const [asking, setAsking] = useState(false);

  return (
    <div>
      <Button
        variant="danger-ghost"
        className="-ml-4"
        disabled={disabled}
        onClick={() => setAsking(true)}
      >
        <Trash2 aria-hidden="true" className="size-5" />
        {label}
      </Button>
      {asking && (
        <ConfirmDialog
          title={`¿Borrar ${item}?`}
          note={note}
          confirmLabel="Borrar"
          pendingLabel="Borrando…"
          isPending={props.isPending}
          error={props.error}
          onConfirm={props.onDelete}
          onClose={() => setAsking(false)}
        />
      )}
    </div>
  );
}
