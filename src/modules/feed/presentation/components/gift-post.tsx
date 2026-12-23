import { CategoryTag } from "@/modules/categories";
import { GiftBox, giftPath, GiftSummary, SurpriseTag } from "@/modules/gifts";
import { Photo } from "@/shared/ui/display/photo";

import type { GiftActivity } from "../../domain/activity.entity";
import { PICTURE, PostCard, type PostFrame } from "./post-card";

type GiftPostProps = PostFrame & { gift: GiftActivity };

export function GiftPost({ gift, ...frame }: GiftPostProps) {
  const picture = gift.photoPath ? (
    <Photo path={gift.photoPath} alt="" className={PICTURE} />
  ) : (
    <GiftBox giftId={gift.id} className={PICTURE} />
  );

  return (
    <PostCard
      href={giftPath(gift.ownerId, gift.id)}
      {...frame}
      picture={picture}
      title={gift.name}
    >
      <GiftSummary price={gift.price} reason={gift.reason} />
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 empty:hidden">
        <CategoryTag id={gift.categoryId} />
        {gift.isSurprise && <SurpriseTag />}
      </div>
    </PostCard>
  );
}
