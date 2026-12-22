"use client";

import { deleteGiftAction, saveGiftAction } from "@/app/actions";
import type { Gift } from "@/lib/data";

import { DeleteButton } from "./delete-button";
import { FormError } from "./form-error";
import { Sheet } from "./sheet";
import { useSave } from "./use-save";

export function GiftForm({
  gift,
  ownerId,
  ownerName,
  isMine,
  onClose,
}: {
  gift?: Gift;
  ownerId: string;
  ownerName: string;
  isMine: boolean;
  onClose: () => void;
}) {
  const { error, pending, save } = useSave();
  const newTitle = isMine ? "Nuevo regalo" : `Anotar para ${ownerName}`;

  return (
    <Sheet
      title={gift ? "Editar regalo" : newTitle}
      note={
        isMine ? undefined : `${ownerName} lo va a ver en su lista, con tu nombre.`
      }
      busy={pending}
      onSave={(form) => saveGiftAction(gift?.id ?? null, ownerId, form)}
      onClose={onClose}
    >
      <label className="field">
        ¿Qué es?
        <input
          name="name"
          required
          maxLength={120}
          defaultValue={gift?.name}
          data-autofocus={gift ? undefined : ""}
        />
      </label>
      <label className="field">
        <span>
          Link <span className="font-normal">(opcional)</span>
        </span>
        {/* type="text": con "url" el navegador rechaza un link sin https. */}
        <input
          name="url"
          type="text"
          inputMode="url"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          defaultValue={gift?.url ?? ""}
        />
      </label>
      <label className="field">
        <span>
          {isMine ? "Por qué te gusta" : "Por qué le gustaría"}{" "}
          <span className="font-normal">(opcional)</span>
        </span>
        <textarea
          name="reason"
          rows={4}
          maxLength={500}
          defaultValue={gift?.reason ?? ""}
        />
      </label>
      {gift && (
        <div>
          <DeleteButton
            item={gift.name}
            label={pending ? "Borrando…" : "Borrar regalo"}
            confirmLabel="¿Seguro? Tocá otra vez para borrar"
            className="btn-text font-bold text-danger"
            disabled={pending}
            onDelete={() => save(() => deleteGiftAction(gift.id), onClose)}
          />
          <FormError message={error} />
        </div>
      )}
    </Sheet>
  );
}
