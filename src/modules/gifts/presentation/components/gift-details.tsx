import { Pencil } from "lucide-react";

import { IconButton } from "@/shared/ui/actions/icon-button";

import type { Gift } from "../../domain/gift.entity";
import type { GiftNote } from "../describe-gift";
import { GiftSummary } from "./gift-summary";
import { GiftTags } from "./gift-tags";
import { StoreLink } from "./store-link";

type GiftDetailsProps = {
  gift: Gift;
  canEdit: boolean;
  note: GiftNote | null;
  onEdit: () => void;
};

export function GiftDetails(props: GiftDetailsProps) {
  const { gift, canEdit, note, onEdit } = props;

  return (
    <div className="mt-3">
      <div className="flex items-start justify-between gap-1">
        <h3 className="pt-0.5 text-lg leading-tight font-bold wrap-anywhere">
          {gift.name}
        </h3>
        {canEdit && (
          <IconButton
            label={`Editar ${gift.name}`}
            icon={Pencil}
            className="-my-2 -mr-3 flex-none"
            onClick={onEdit}
          />
        )}
      </div>
      <GiftSummary price={gift.price} reason={gift.reason} />
      <GiftTags categoryId={gift.categoryId} note={note} />
      {gift.url && <StoreLink url={gift.url} giftName={gift.name} />}
    </div>
  );
}
