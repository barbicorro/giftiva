import { type Gift, isTaken } from "../../domain/gift.entity";
import type { GiftAudience, GiftClaim } from "../describe-gift";
import { AudienceBadge } from "./audience-badge.component";
import { ClaimBadge } from "./claim-tag.component";
import { GiftThumbnail } from "./gift-thumbnail.component";

type GiftPhotoProps = {
  gift: Gift;
  audience: GiftAudience | null;
  claim: GiftClaim | null;
};

/** Las caras son de quienes lo ven. Si ya lo regalan o lo tiene, eso se lee abajo. */
export function GiftPhoto({ gift, audience, claim }: GiftPhotoProps) {
  return (
    <div className="relative">
      <GiftThumbnail gift={gift} />
      <div className="pointer-events-none absolute inset-x-2 bottom-2 flex gap-1">
        {audience && !isTaken(gift) && <AudienceBadge audience={audience} />}
        {claim && <ClaimBadge claim={claim} />}
      </div>
    </div>
  );
}
