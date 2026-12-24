"use client";

import { Check, Copy } from "lucide-react";

import { useCopy } from "@/shared/hooks/use-copy";
import { Button } from "@/shared/ui/actions/button.component";
import { Input } from "@/shared/ui/forms/field.component";
import { FormError } from "@/shared/ui/forms/form-error.component";
import { Dialog } from "@/shared/ui/overlays/dialog.component";

type InviteDialogProps = {
  link: string | null;
  error: string | null;
  onClose: () => void;
};

export function InviteDialog({ link, error, onClose }: InviteDialogProps) {
  return (
    <Dialog
      title="Invitar a alguien"
      note="Mandale este link para que sean gifters, tenga cuenta o no. Sirve para una sola persona y vence en 7 días."
      onClose={onClose}
    >
      {error ? <FormError message={error} /> : <InviteLink link={link} />}
      <Button variant="ghost" className="mt-2 w-full" onClick={onClose}>
        Cerrar
      </Button>
    </Dialog>
  );
}

function InviteLink({ link }: { link: string | null }) {
  return (
    <div aria-busy={!link} className="flex flex-col gap-3">
      <Input
        readOnly
        aria-label="Link de invitación"
        value={link ?? "Creando el link…"}
        onFocus={(event) => event.target.select()}
      />
      <CopyButton text={link} />
    </div>
  );
}

function CopyButton({ text }: { text: string | null }) {
  const { copied, copy } = useCopy();
  const Icon = copied ? Check : Copy;

  return (
    <Button size="lg" disabled={!text} onClick={() => text && copy(text)}>
      <Icon aria-hidden="true" className="size-5" />
      <span aria-live="polite">{copied ? "Copiado" : "Copiar link"}</span>
    </Button>
  );
}
