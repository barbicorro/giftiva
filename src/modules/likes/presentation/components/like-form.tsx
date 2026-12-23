"use client";

import { Field, Input } from "@/shared/ui/forms/field";
import { IconPicker } from "@/shared/ui/forms/icon-picker";
import { Sheet } from "@/shared/ui/overlays/sheet";

import { LIKE_MAX_LENGTH } from "../../application/schemas/like.schema";
import type { Like } from "../../domain/like.entity";
import { useDeleteLike } from "../hooks/use-delete-like";
import { useSaveLike } from "../hooks/use-save-like";

type LikeFormProps = {
  ownerId: string;
  like: Like | null;
  onClose: () => void;
};

export function LikeForm({ ownerId, like, onClose }: LikeFormProps) {
  const save = useSaveLike(ownerId, like?.id ?? null);
  const remove = useDeleteLike();

  return (
    <Sheet
      title={like ? "Editar algo que te gusta" : "Agregar algo que te gusta"}
      save={save}
      removal={
        like
          ? {
              id: like.id,
              mutation: remove,
              item: like.label,
              label: "Borrar",
            }
          : undefined
      }
      onClose={onClose}
    >
      <Field label="Qué te gusta">
        <Input
          name="label"
          required
          maxLength={LIKE_MAX_LENGTH}
          defaultValue={like?.label}
          data-autofocus
        />
      </Field>
      <IconPicker current={like?.icon ?? null} />
    </Sheet>
  );
}
