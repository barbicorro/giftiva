import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";

import { CategoryTag } from "@/modules/categories";
import {
  ClaimBadge,
  ClaimTag,
  GiftMenu,
  GiftSummary,
  GiverTag,
  SurpriseTag,
  useSharedGift,
} from "@/modules/gifts";
import { GiftBox } from "@/shared/ui/artwork/gift-box.component";
import { Photo } from "@/shared/ui/display/photo.component";
import { FormError } from "@/shared/ui/forms/form-error.component";

import type { GiftActivity } from "../../domain/activity.entity";
import {
  PICTURE,
  PostCard,
  type PostFrame,
  TITLE_LINK,
} from "./post-card.component";

type GiftPostProps = PostFrame &
  Pick<ComponentProps<typeof GiftMenu>, "onCopy"> & {
    gift: GiftActivity;
    context: Parameters<typeof useSharedGift>[1];
  };

export function GiftPost(props: GiftPostProps) {
  const { gift, context, onCopy, ...frame } = props;
  const { claim, copy, actions, error } = useSharedGift(gift, context);
  // En la lista la foto es chica, y el aviso no entra encima.
  const isClaimOnPhoto = frame.mode === "cards";
  const photo = gift.photoPath ? (
    <Photo path={gift.photoPath} alt="" className={PICTURE} />
  ) : (
    <GiftBox seed={gift.id} className={PICTURE} />
  );

  return (
    <PostCard
      {...frame}
      picture={
        <div className="relative">
          {photo}
          {claim && isClaimOnPhoto && (
            <div className="absolute inset-x-2 bottom-2 flex">
              <ClaimBadge claim={claim} />
            </div>
          )}
        </div>
      }
      menu={
        copy && (
          <GiftMenu
            gift={gift}
            actions={actions}
            claim={claim}
            copy={copy}
            onCopy={onCopy}
          />
        )
      }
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
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 empty:hidden">
        {gift.isSurprise && <SurpriseTag />}
        {claim && isClaimOnPhoto && <GiverTag claim={claim} />}
        {claim && !isClaimOnPhoto && <ClaimTag claim={claim} />}
      </div>
      <FormError message={error} />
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
