import type { ThemedUser } from "@/modules/users";
import { giftAnchor } from "@/shared/lib/routes";

import type { Gift } from "../../domain/gift.entity";
import { describeGift } from "../describe-gift";
import { GiftDetails } from "./gift-details";
import { GiftThumbnail } from "./gift-thumbnail";

type GiftListProps = {
  gifts: Gift[];
  ownerId: string;
  viewerId: string;
  people: ThemedUser[];
  onEdit: (giftId: string) => void;
};

export function GiftList(props: GiftListProps) {
  const { gifts, onEdit, ...context } = props;

  return (
    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 xl:grid-cols-3 xl:gap-x-6">
      {gifts.map((gift) => (
        <li
          key={gift.id}
          id={giftAnchor(gift.id)}
          className="min-w-0 scroll-mt-24"
        >
          <GiftThumbnail gift={gift} />
          <GiftDetails
            gift={gift}
            {...describeGift(gift, context)}
            onEdit={() => onEdit(gift.id)}
          />
        </li>
      ))}
    </ul>
  );
}
