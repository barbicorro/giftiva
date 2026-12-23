"use client";

import { cx } from "@/shared/styles/cx";
import type { ViewMode } from "@/shared/view-mode/view-mode";

import type { Gift } from "../../domain/gift.entity";
import { giftAnchor } from "../../gifts.routes";
import type { ListContext } from "../describe-audience";
import { describeGift } from "../describe-gift";
import { useGiftActions } from "../hooks/use-gift-actions";
import { GiftDetails } from "./gift-details";
import { GiftMenu } from "./gift-menu";
import { GiftPhoto } from "./gift-photo";
import { OwnerButtons } from "./owner-buttons";

type GiftListProps = ListContext & {
  gifts: Gift[];
  mode: ViewMode;
  onEdit: (gift: Gift) => void;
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
    list: "-mb-8 grid grid-cols-2 gap-x-4 xl:grid-cols-3 xl:gap-x-6",
    item: "row-span-8 grid grid-cols-1 grid-rows-subgrid pb-8",
    photo: "mb-3",
    details: "row-span-7 grid grid-cols-1 grid-rows-subgrid",
    actions: "absolute top-1.5 right-1.5 flex rounded-full bg-white shadow-sm",
  },
  // En pantallas angostas el texto no entra al lado de la foto, y va abajo.
  list: {
    list: "divide-y divide-line/30",
    item: "flex gap-4 py-4 max-[24rem]:flex-col max-[24rem]:gap-3",
    photo: "w-24 flex-none self-start sm:w-32 max-[24rem]:w-full",
    details: "min-w-0 flex-1",
    actions:
      "-mt-2 -mr-2 flex flex-none flex-col self-start max-[24rem]:absolute max-[24rem]:top-5.5 max-[24rem]:right-1.5 max-[24rem]:m-0 max-[24rem]:flex-row max-[24rem]:rounded-full max-[24rem]:bg-white max-[24rem]:shadow-sm",
  },
};

export function GiftList(props: GiftListProps) {
  const { gifts, mode, onEdit, ...context } = props;

  return (
    <ul className={cx("mt-6", LAYOUTS[mode].list)}>
      {gifts.map((gift) => (
        <GiftItem
          key={gift.id}
          gift={gift}
          mode={mode}
          {...describeGift(gift, context)}
          onEdit={() => onEdit(gift)}
        />
      ))}
    </ul>
  );
}

type GiftItemProps = ReturnType<typeof describeGift> & {
  gift: Gift;
  mode: ViewMode;
  onEdit: () => void;
};

function GiftItem(props: GiftItemProps) {
  const { gift, mode, audience, note, price, canFeature, ...menu } = props;
  const layout = LAYOUTS[mode];
  const actions = useGiftActions(gift);

  return (
    <li
      id={giftAnchor(gift.id)}
      className={cx("relative min-w-0 scroll-mt-24", layout.item)}
    >
      <div className={layout.photo}>
        <GiftPhoto gift={gift} audience={audience} />
      </div>
      <GiftDetails
        gift={gift}
        note={note}
        price={price}
        claim={menu.claim}
        error={actions.error}
        className={layout.details}
      />
      <div className={layout.actions}>
        {canFeature ? (
          <OwnerButtons gift={gift} actions={actions} onEdit={menu.onEdit} />
        ) : (
          <GiftMenu {...menu} gift={gift} actions={actions} />
        )}
      </div>
    </li>
  );
}
