import { CategoryTag } from "@/modules/categories";
import { FormError } from "@/shared/ui/forms/form-error";

import type { Gift } from "../../domain/gift.entity";
import type { GiftAudience, GiftClaim, GiftNote } from "../describe-gift";
import { ClaimTag } from "./claim-tag";
import { GiftContext } from "./gift-context";
import { GiftPrice, GiftReason } from "./gift-summary";
import { StoreLink } from "./store-link";

type GiftDetailsProps = {
  gift: Gift;
  note: GiftNote | null;
  price: number | null;
  audience: GiftAudience | null;
  claim: GiftClaim | null;
  isClaimOnPhoto: boolean;
  error: string | null;
  className: string;
};

/**
 * Cada dato va en su propia caja, aunque esté vacía: en las tarjetas es una
 * fila de la grilla, y así quedan a la misma altura que en las de al lado.
 */
export function GiftDetails(props: GiftDetailsProps) {
  const { gift, note, price, audience, claim } = props;
  const { isClaimOnPhoto, error, className } = props;

  // La lista del celular es para recorrer rápido: el resto está en las tarjetas.
  const extra = isClaimOnPhoto ? undefined : "max-sm:hidden";

  return (
    <div className={className}>
      <div>
        <CategoryTag id={gift.categoryId} fallback="Sin categoría" />
      </div>
      <h3 className="text-lg leading-tight font-bold wrap-anywhere">
        {gift.name}
      </h3>
      <div>
        <GiftPrice
          price={price}
          fallback={gift.price === null ? "Sin precio" : undefined}
        />
      </div>
      <div className={extra}>
        <GiftReason reason={gift.reason} />
      </div>
      <div className={extra}>
        {gift.url && <StoreLink url={gift.url} giftName={gift.name} />}
      </div>
      <div className={extra}>
        <GiftContext
          gift={gift}
          note={note}
          audience={audience}
          claim={isClaimOnPhoto ? claim : null}
        />
      </div>
      <div className="mt-2">
        {claim && !isClaimOnPhoto && <ClaimTag claim={claim} />}
        <FormError message={error} />
      </div>
    </div>
  );
}
