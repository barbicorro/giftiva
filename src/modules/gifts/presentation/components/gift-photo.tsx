import type { Gift } from "../../domain/gift.entity";
import type { GiftAudience } from "../describe-gift";
import { AudienceBadge } from "./audience-badge";
import { GiftThumbnail } from "./gift-thumbnail";

type GiftPhotoProps = { gift: Gift; audience: GiftAudience };

/** Solo avisa quién lo ve si no son todos: lo habitual no necesita aviso. */
export function GiftPhoto({ gift, audience }: GiftPhotoProps) {
  return (
    <div className="relative">
      <GiftThumbnail gift={gift} />
      {gift.visibility !== "friends" && <AudienceBadge audience={audience} />}
    </div>
  );
}
