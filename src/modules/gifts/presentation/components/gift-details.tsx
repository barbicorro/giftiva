import { Pencil } from "lucide-react";

import { IconButton } from "@/shared/ui/actions/icon-button";

import type { Gift } from "../../domain/gift.entity";
import type { GiftClaim as Claim, GiftClone, GiftNote } from "../describe-gift";
import { CloneGift } from "./clone-gift";
import { GiftClaim } from "./gift-claim";
import { GiftSummary } from "./gift-summary";
import { GiftTags } from "./gift-tags";
import { StoreLink } from "./store-link";

type GiftDetailsProps = {
  gift: Gift;
  canEdit: boolean;
  note: GiftNote | null;
  price: number | null;
  claim: Claim | null;
  clone: GiftClone | null;
  onEdit: () => void;
};

export function GiftDetails(props: GiftDetailsProps) {
  const { gift, canEdit, note, price, claim, clone, onEdit } = props;

  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-1">
        <h3 className="pt-0.5 text-lg leading-tight font-bold wrap-anywhere">
          {gift.name}
        </h3>
        {canEdit && (
          <IconButton
            label={`Editar ${gift.name}`}
            icon={Pencil}
            // Aparece al pasar por el regalo. En el celular no hay hover: se ve siempre.
            className="-my-2 -mr-3 flex-none group-hover/gift:opacity-100 focus-visible:opacity-100 pointer-fine:opacity-0"
            onClick={onEdit}
          />
        )}
      </div>
      <GiftSummary price={price} reason={gift.reason} />
      <GiftTags gift={gift} note={note} />
      {gift.url && <StoreLink url={gift.url} giftName={gift.name} />}
      {claim && <GiftClaim giftId={gift.id} claim={claim} />}
      {clone && <CloneGift {...clone} />}
    </div>
  );
}
