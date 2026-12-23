"use client";

import { FormError } from "@/shared/ui/forms/form-error";

import type { Gift } from "../../domain/gift.entity";
import type { GiftAudience } from "../describe-gift";
import { useFeatureGift } from "../hooks/use-feature-gift";
import { AudienceBadge } from "./audience-badge";
import { FeatureButton } from "./feature-button";
import { GiftThumbnail } from "./gift-thumbnail";

type GiftPhotoProps = {
  gift: Gift;
  audience: GiftAudience;
  canEdit: boolean;
  canFeature: boolean;
};

/** La foto con lo que va encima: quién lo ve y si está destacado. */
export function GiftPhoto(props: GiftPhotoProps) {
  const { gift, audience, canEdit, canFeature } = props;
  const feature = useFeatureGift(gift.id);
  // En una lista ajena, lo que ven todos los amigos no necesita aviso.
  const showsAudience = canEdit || gift.visibility !== "friends";

  return (
    <>
      <div className="relative">
        <GiftThumbnail gift={gift} />
        {showsAudience && (
          <AudienceBadge visibility={gift.visibility} audience={audience} />
        )}
        {canFeature && (
          <FeatureButton
            giftName={gift.name}
            isFeatured={gift.isFeatured}
            disabled={feature.isPending}
            onToggle={() => feature.mutate(!gift.isFeatured)}
          />
        )}
      </div>
      <FormError message={feature.error} />
    </>
  );
}
