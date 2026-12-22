import Link from "next/link";

import { CategoryTag } from "@/modules/categories";
import { giftPath } from "@/modules/gifts";
import { GiftBox, GiftSummary } from "@/modules/gifts";
import { Photo } from "@/shared/ui/display/photo";

import type { GiftActivity } from "../../domain/activity.entity";

const PICTURE = "aspect-4/3 w-full rounded-card";

export function GiftPost({ gift }: { gift: GiftActivity }) {
  return (
    <Link
      href={giftPath(gift.ownerId, gift.id)}
      className="group block rounded-card"
    >
      {gift.photoPath ? (
        <Photo path={gift.photoPath} alt="" className={PICTURE} />
      ) : (
        <GiftBox giftId={gift.id} className={PICTURE} />
      )}
      <h2 className="mt-3 text-xl leading-tight font-bold underline-offset-4 wrap-anywhere group-hover:underline">
        {gift.name}
      </h2>
      <GiftSummary price={gift.price} reason={gift.reason} />
      <div className="mt-2 flex empty:hidden">
        <CategoryTag id={gift.categoryId} />
      </div>
    </Link>
  );
}
