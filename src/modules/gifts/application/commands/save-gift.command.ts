import type { ImageChange } from "@/core/images/image";
import type { ImageStore } from "@/core/images/image-store.interface";
import { saveWithImage } from "@/core/images/save-with-image";
import type { Result } from "@/core/lib/result";

import type { GiftInput } from "../../domain/gift.entity";
import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: GiftsRepository; images: ImageStore };

export type SaveGiftInput = {
  /** Null para un regalo nuevo. */
  id: string | null;
  ownerId: string;
  gift: GiftInput;
  photo: ImageChange;
};

export function saveGift(
  { gifts, images }: Deps,
  { id, ownerId, gift, photo }: SaveGiftInput,
): Promise<Result<null>> {
  const findCurrent = async () => (id ? gifts.findPhotoPath(id) : null);

  return saveWithImage(
    images,
    { ownerId, change: photo, findCurrent },
    (photoPath) => {
      const input = { ...gift, photoPath };
      return id ? gifts.update(id, input) : gifts.create(ownerId, input);
    },
  );
}
