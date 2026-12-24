"use client";

import { Suspense } from "react";

import { personPath } from "@/modules/users";
import { Skeleton } from "@/shared/ui/display/skeleton.component";
import { Sheet } from "@/shared/ui/overlays/sheet.component";
import type { Notice } from "@/shared/ui/overlays/toast.component";

import type { Gift, GiftTemplate } from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { useDeleteGift } from "../hooks/use-delete-gift";
import { useSaveGift } from "../hooks/use-save-gift";
import { GiftFields } from "./gift-fields.component";

type GiftFormProps = ListContext & {
  gift?: Gift;
  /** Solo para un regalo nuevo. */
  template?: GiftTemplate;
  onClose: () => void;
};

function titleOf({ gift, owner, viewerId }: GiftFormProps): string {
  if (gift) return "Editar regalo";
  return owner.id === viewerId ? "Nuevo regalo" : `Agregar para ${owner.name}`;
}

function noticeOf({ gift, owner, viewerId }: GiftFormProps): Notice {
  if (gift) return { text: "Se guardaron los cambios." };
  if (owner.id !== viewerId)
    return { text: `Se agregó a la lista de ${owner.name}.` };
  return {
    text: "Se agregó a tu lista.",
    link: { href: personPath(viewerId), label: "Verla" },
  };
}

export function GiftForm(props: GiftFormProps) {
  const { gift, template, onClose, ...context } = props;
  const save = useSaveGift(context.owner.id, gift?.id ?? null, noticeOf(props));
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
          action: "Borrar regalo",
        }
      }
      onClose={onClose}
    >
      {/* Los amigos en común pueden no estar cargados todavía. */}
      <Suspense fallback={<Skeleton className="h-72 rounded-card" />}>
        <GiftFields {...context} gift={gift} template={template} />
      </Suspense>
    </Sheet>
  );
}
