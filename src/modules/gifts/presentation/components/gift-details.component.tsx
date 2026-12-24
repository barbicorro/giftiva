import { CategoryTag } from "@/modules/categories";
import { FormError } from "@/shared/ui/forms/form-error.component";
import { Title } from "@/shared/ui/layout/title.component";

import type { Gift } from "../../domain/gift.entity";
import type { GiftAudience, GiftClaim, GiftNote } from "../describe-gift";
import { ClaimTag } from "./claim-tag.component";
import { GiftContext } from "./gift-context.component";
import { GiftPrice, GiftReason } from "./gift-summary.component";
import { StoreLink } from "./store-link.component";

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
        <CategoryTag id={gift.categoryId} />
      </div>
      <Title as="h3" variant="subtitle">
        {gift.name}
      </Title>
      <div>
        <GiftPrice price={price} hasPrice={gift.price !== null} />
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
