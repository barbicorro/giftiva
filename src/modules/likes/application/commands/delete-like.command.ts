import { iconImagePath } from "@/core/icons/icon";
import { deleteWithImage } from "@/core/images/delete-with-image";
import type { ImageStore } from "@/core/images/image-store.interface";
import type { Result } from "@/core/lib/result";

import type { LikesRepository } from "../../domain/likes-repository.interface";

type Deps = { likes: LikesRepository; images: ImageStore };

export const deleteLike = (
  { likes, images }: Deps,
  id: string,
): Promise<Result<null>> =>
  deleteWithImage(images, {
    findCurrent: async () => iconImagePath(await likes.findIcon(id)),
    remove: () => likes.delete(id),
  });
