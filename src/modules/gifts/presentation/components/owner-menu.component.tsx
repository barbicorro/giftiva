import {
  Gift as GiftIcon,
  Pencil,
  ShoppingBag,
  Star,
  StarOff,
  Undo2,
} from "lucide-react";

import { MenuAction } from "@/shared/ui/overlays/menu-item.component";
import { MoreMenu } from "@/shared/ui/overlays/more-menu.component";

import type { Gift } from "../../domain/gift.entity";
import type { GiftActions } from "../hooks/use-gift-actions";

type OwnerMenuProps = {
  gift: Gift;
  actions: GiftActions;
  onEdit: () => void;
};

/** Lo que se puede hacer con un regalo de la lista propia. */
export function OwnerMenu({ gift, actions, onEdit }: OwnerMenuProps) {
  return (
    <MoreMenu label={`Opciones de ${gift.name}`}>
      <MenuAction icon={Pencil} onClick={onEdit}>
        Editar
      </MenuAction>
      {gift.receivedAs ? (
        <MenuAction
          icon={Undo2}
          disabled={actions.isPending}
          onClick={() => actions.setReceived(null)}
        >
          Volver a mis ideas
        </MenuAction>
      ) : (
        <IdeaActions gift={gift} actions={actions} />
      )}
    </MoreMenu>
  );
}

function IdeaActions({ gift, actions }: Omit<OwnerMenuProps, "onEdit">) {
  const { isPending, setReceived, toggleFeatured } = actions;

  return (
    <>
      <MenuAction
        icon={gift.isFeatured ? StarOff : Star}
        disabled={isPending}
        onClick={toggleFeatured}
      >
        {gift.isFeatured ? "Dejar de destacar" : "Destacar"}
      </MenuAction>
      <MenuAction
        icon={GiftIcon}
        disabled={isPending}
        onClick={() => setReceived("gift")}
      >
        Ya me lo regalaron
      </MenuAction>
      <MenuAction
        icon={ShoppingBag}
        disabled={isPending}
        onClick={() => setReceived("purchase")}
      >
        Ya me lo compré
      </MenuAction>
    </>
  );
}
