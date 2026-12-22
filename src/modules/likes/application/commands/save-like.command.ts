import type { ImageStore } from "@/core/images/image-store.interface";
import type { Result } from "@/core/result";

import type { IconChange } from "../../domain/icon-change";
import type { LikesRepository } from "../../domain/likes-repository.interface";
import { saveWithIcon } from "./save-with-icon";

export type SaveLikeInput = {
  id: string | null;
  ownerId: string;
  label: string;
  icon: IconChange;
};

type Deps = { likes: LikesRepository; images: ImageStore };

export function saveLike(
  { likes, images }: Deps,
  { id, ownerId, label, icon }: SaveLikeInput,
): Promise<Result<null>> {
  const findCurrent = async () => (id ? likes.findIcon(id) : null);
  return saveWithIcon(
    images,
    { ownerId, change: icon, findCurrent },
    (next) => {
      const input = { label, icon: next };
      return id ? likes.update(id, input) : likes.create(input);
    },
  );
}
