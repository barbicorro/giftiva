import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { CategoryTag } from "@/modules/categories";
import { GiftBox, GiftSummary, SurpriseTag } from "@/modules/gifts";
import { Photo } from "@/shared/ui/display/photo";

import type { GiftActivity } from "../../domain/activity.entity";
import { PICTURE, PostCard, type PostFrame, TITLE_LINK } from "./post-card";

type GiftPostProps = PostFrame & { gift: GiftActivity; reactions: ReactNode };

export function GiftPost({ gift, ...frame }: GiftPostProps) {
  const picture = gift.photoPath ? (
    <Photo path={gift.photoPath} alt="" className={PICTURE} />
  ) : (
    <GiftBox giftId={gift.id} className={PICTURE} />
  );

  return (
    <PostCard
      {...frame}
      picture={picture}
      eyebrow={<CategoryTag id={gift.categoryId} />}
      title={
        gift.url ? <StoreTitle url={gift.url} name={gift.name} /> : gift.name
      }
    >
      <GiftSummary
        price={gift.price}
        hasPrice={gift.hasPrice}
        reason={gift.reason}
      />
      {gift.isSurprise && (
        <div className="mt-2">
          <SurpriseTag />
        </div>
      )}
    </PostCard>
  );
}

function StoreTitle({ url, name }: { url: string; name: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={TITLE_LINK}
    >
      {name}
      <ArrowUpRight
        aria-hidden="true"
        className="ml-1 inline size-4 text-paper"
      />
      <span className="sr-only"> (abre la tienda en otra pestaña)</span>
    </a>
  );
}
