"use client";

import { Sheet } from "@/shared/ui/overlays/sheet";

import type { Gift } from "../../domain/gift.entity";
import { useDeleteGift } from "../hooks/use-delete-gift";
import { useSaveGift } from "../hooks/use-save-gift";
import { GiftFields } from "./gift-fields";

type GiftFormProps = {
  gift: Gift | undefined;
  /** La categoría con la que empieza un regalo nuevo. */
  newCategoryId: string | null;
  ownerId: string;
  ownerName: string;
  isMine: boolean;
  onClose: () => void;
};

function headingOf({ gift, ownerName, isMine }: GiftFormProps) {
  const title = isMine ? "Nuevo regalo" : `Anotar para ${ownerName}`;
  return {
    title: gift ? "Editar regalo" : title,
    note: isMine
      ? undefined
      : `${ownerName} lo va a ver en su lista, con tu nombre.`,
  };
}

export function GiftForm(props: GiftFormProps) {
  const { gift, newCategoryId, ownerId, isMine, onClose } = props;
  const save = useSaveGift(ownerId, gift?.id ?? null);
  const remove = useDeleteGift(ownerId);

  return (
    <Sheet
      {...headingOf(props)}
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
    >
      <GiftFields
        gift={gift}
        categoryId={gift ? gift.categoryId : newCategoryId}
        isMine={isMine}
      />
    </Sheet>
  );
}
