import { deleteWithImage } from "@/core/images/delete-with-image";
import type { ImageStore } from "@/core/images/image-store.interface";
import type { Result } from "@/core/lib/result";

import type { GiftsRepository } from "../../domain/gifts-repository.interface";

type Deps = { gifts: GiftsRepository; images: ImageStore };

export const deleteGift = (
  { gifts, images }: Deps,
  id: string,
): Promise<Result<null>> =>
  deleteWithImage(images, {
    findCurrent: () => gifts.findPhotoPath(id),
    remove: () => gifts.delete(id),
  });
