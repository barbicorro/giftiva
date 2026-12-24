"use client";

import { useState } from "react";

import { Photo } from "@/shared/ui/display/photo.component";

import type { Gift } from "../../domain/gift.entity";
import { GiftBox } from "./gift-box.component";
import { PhotoViewer } from "./photo-viewer.component";

export function GiftThumbnail({ gift }: { gift: Gift }) {
  const [viewing, setViewing] = useState(false);
  const { id, name, photoPath } = gift;
  if (!photoPath)
    return <GiftBox giftId={id} className="aspect-4/3 rounded-card" />;

  return (
    <>
      <button
        type="button"
        aria-label={`Ver la foto de ${name}`}
        className="block aspect-4/3 w-full overflow-hidden rounded-card"
        onClick={() => setViewing(true)}
      >
        <Photo path={photoPath} alt="" className="size-full" />
      </button>
      {viewing && (
        <PhotoViewer
          path={photoPath}
          name={name}
          onClose={() => setViewing(false)}
        />
      )}
    </>
  );
}
