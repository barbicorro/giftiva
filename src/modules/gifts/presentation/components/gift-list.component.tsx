"use client";

import { cx } from "@/shared/styles/cx";
import { CARD_GRID } from "@/shared/view-mode/card-grid";
import type { ViewMode } from "@/shared/view-mode/view-mode";

import type { Gift, GiftTemplate } from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { describeGift } from "../describe-gift";
import { useGiftActions } from "../hooks/use-gift-actions";
import { GiftDetails } from "./gift-details.component";
import { GiftMenu } from "./gift-menu.component";
import { GiftPhoto } from "./gift-photo.component";
import { OwnerMenu } from "./owner-menu.component";

type GiftListProps = ListContext & {
  gifts: Gift[];
  mode: ViewMode;
  onEdit: (gift: Gift) => void;
  onCopy: (template: GiftTemplate) => void;
};

type Layout = {
  list: string;
  item: string;
  photo: string;
  details: string;
  actions: string;
};

const LAYOUTS: Record<ViewMode, Layout> = {
  // Las 8 filas de cada tarjeta son las de la grilla: la foto y 7 datos.
  cards: {
    list: cx("-mb-10", CARD_GRID),
    item: "row-span-8 grid grid-cols-1 grid-rows-subgrid pb-10",
    photo: "mb-3",
    details: "row-span-7 grid grid-cols-1 grid-rows-subgrid",
    actions: "absolute top-1.5 right-1.5 rounded-full bg-white shadow-sm",
  },
  list: {
    list: "divide-y divide-line/30",
    item: "flex gap-3 py-4 first:pt-0 sm:gap-4",
    photo: "w-24 flex-none self-start sm:w-32",
    details: "min-w-0 flex-1",
    actions: "-mt-2 -mr-2 flex-none self-start",
  },
};

export function GiftList(props: GiftListProps) {
  const { gifts, mode, onEdit, onCopy, ...context } = props;

  return (
    <ul className={LAYOUTS[mode].list}>
      {gifts.map((gift) => (
        <GiftItem
          key={gift.id}
          gift={gift}
          mode={mode}
          {...describeGift(gift, context)}
          onEdit={() => onEdit(gift)}
          onCopy={onCopy}
        />
      ))}
    </ul>
  );
}

type GiftItemProps = ReturnType<typeof describeGift> & {
  gift: Gift;
  mode: ViewMode;
  onEdit: () => void;
  onCopy: (template: GiftTemplate) => void;
};

function GiftItem(props: GiftItemProps) {
  const { gift, mode, audience, note, price, claim, copy } = props;
  const { isMine, canEdit, onEdit, onCopy } = props;
  const layout = LAYOUTS[mode];
  const actions = useGiftActions(gift);
  // En la lista la foto es chica, y el aviso no entra encima.
  const isClaimOnPhoto = mode === "cards";

  return (
    <li className={cx("relative min-w-0", layout.item)}>
      <div className={layout.photo}>
        <GiftPhoto
          gift={gift}
          audience={audience}
          claim={isClaimOnPhoto ? claim : null}
        />
      </div>
      <GiftDetails
        gift={gift}
        note={note}
        price={price}
        audience={audience}
        claim={claim}
        isClaimOnPhoto={isClaimOnPhoto}
        error={actions.error}
        className={layout.details}
      />
      <div className={layout.actions}>
        {isMine ? (
          <OwnerMenu gift={gift} actions={actions} onEdit={onEdit} />
        ) : (
          <GiftMenu
            gift={gift}
            actions={actions}
            claim={claim}
            copy={copy}
            onCopy={onCopy}
            onEdit={canEdit ? onEdit : undefined}
          />
        )}
      </div>
    </li>
  );
}
