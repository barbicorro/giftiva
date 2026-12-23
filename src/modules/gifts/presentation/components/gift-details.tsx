import { CategoryTag } from "@/modules/categories";
import { FormError } from "@/shared/ui/forms/form-error";

import type { Gift } from "../../domain/gift.entity";
import type { GiftClaim, GiftNote } from "../describe-gift";
import { ClaimTag } from "./claim-tag";
import { GiftContext } from "./gift-context";
import { GiftPrice, GiftReason } from "./gift-summary";
import { StoreLink } from "./store-link";

type GiftDetailsProps = {
  gift: Gift;
  note: GiftNote | null;
  price: number | null;
  claim: GiftClaim | null;
  error: string | null;
  className: string;
};

/**
 * Cada dato va en su propia caja, aunque esté vacía: en las tarjetas es una
 * fila de la grilla, y así quedan a la misma altura que en las de al lado.
 */
export function GiftDetails(props: GiftDetailsProps) {
  const { gift, note, price, claim, error, className } = props;

  return (
    <div className={className}>
      <div>
        <CategoryTag id={gift.categoryId} />
      </div>
      <h3 className="text-lg leading-tight font-bold wrap-anywhere">
        {gift.name}
      </h3>
      <div>
        <GiftPrice price={price} />
      </div>
      <div>
        <GiftReason reason={gift.reason} />
      </div>
      <div>{gift.url && <StoreLink url={gift.url} giftName={gift.name} />}</div>
      <GiftContext gift={gift} note={note} />
      <div className="mt-2">
        {claim && <ClaimTag claim={claim} />}
        <FormError message={error} />
      </div>
    </div>
  );
}
