import { cx } from "@/shared/styles/cx";
import type { ViewMode } from "@/shared/view-mode/view-mode";

import type { Gift } from "../../domain/gift.entity";
import { giftAnchor } from "../../gifts.routes";
import type { ListContext } from "../describe-audience";
import { describeGift } from "../describe-gift";
import { GiftDetails } from "./gift-details";
import { GiftThumbnail } from "./gift-thumbnail";

type GiftListProps = ListContext & {
  gifts: Gift[];
  mode: ViewMode;
  onEdit: (gift: Gift) => void;
};

const LAYOUTS: Record<ViewMode, { list: string; item: string; photo: string }> =
  {
    cards: {
      list: "grid grid-cols-2 gap-x-4 gap-y-8 xl:grid-cols-3 xl:gap-x-6",
      item: "flex-col gap-3",
      photo: "w-full",
    },
    list: {
      list: "divide-y divide-line/30",
      item: "gap-4 py-4",
      photo: "w-24 flex-none sm:w-32",
    },
  };

export function GiftList(props: GiftListProps) {
  const { gifts, mode, onEdit, ...context } = props;
  const layout = LAYOUTS[mode];

  return (
    <ul className={cx("mt-6", layout.list)}>
      {gifts.map((gift) => (
        <li
          key={gift.id}
          id={giftAnchor(gift.id)}
          className={cx("group/gift flex min-w-0 scroll-mt-24", layout.item)}
        >
          <div className={layout.photo}>
            <GiftThumbnail gift={gift} />
          </div>
          <GiftDetails
            gift={gift}
            {...describeGift(gift, context)}
            onEdit={() => onEdit(gift)}
          />
        </li>
      ))}
    </ul>
  );
}
