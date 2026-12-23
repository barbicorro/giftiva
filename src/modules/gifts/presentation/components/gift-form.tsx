"use client";

import { Sheet } from "@/shared/ui/overlays/sheet";

import type { Gift } from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { useDeleteGift } from "../hooks/use-delete-gift";
import { useSaveGift } from "../hooks/use-save-gift";
import { GiftFields } from "./gift-fields";

type GiftFormProps = ListContext & {
  gift?: Gift;
  /** La categoría con la que empieza un regalo nuevo. */
  newCategoryId?: string;
  onClose: () => void;
  onSaved?: () => void;
};

function titleOf({ gift, owner, viewerId }: GiftFormProps): string {
  if (gift) return "Editar regalo";
  return owner.id === viewerId ? "Nuevo regalo" : `Anotar para ${owner.name}`;
}

export function GiftForm(props: GiftFormProps) {
  const { gift, newCategoryId, onClose, onSaved, ...context } = props;
  const save = useSaveGift(context.owner.id, gift?.id ?? null);
  const remove = useDeleteGift();

  return (
    <Sheet
      title={titleOf(props)}
      save={save}
      removal={
        gift && {
          id: gift.id,
          mutation: remove,
          item: gift.name,
          label: "Borrar regalo",
        }
      }
      onClose={onClose}
      onSaved={onSaved}
    >
      <GiftFields
        {...context}
        gift={gift}
        categoryId={gift ? gift.categoryId : (newCategoryId ?? null)}
      />
    </Sheet>
  );
}
