import { Pencil, Star } from "lucide-react";

import { IconButton } from "@/shared/ui/actions/icon-button";

import type { Gift } from "../../domain/gift.entity";
import type { GiftActions } from "../hooks/use-gift-actions";

type OwnerButtonsProps = {
  gift: Gift;
  actions: GiftActions;
  onEdit: () => void;
};

/** En la lista propia, destacar y editar están a un toque. */
export function OwnerButtons({ gift, actions, onEdit }: OwnerButtonsProps) {
  return (
    <>
      <IconButton
        label={`Editar ${gift.name}`}
        icon={Pencil}
        onClick={onEdit}
      />
      <IconButton
        label={`Destacar ${gift.name}`}
        icon={Star}
        aria-pressed={gift.isFeatured}
        disabled={actions.isPending}
        onClick={actions.toggleFeatured}
        className="aria-pressed:text-paper aria-pressed:[&_svg]:fill-current"
      />
    </>
  );
}
