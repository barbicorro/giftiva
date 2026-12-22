import { type Icon, iconImagePath } from "@/core/icon";
import type { ImageChange } from "@/core/images/image";
import type { ImageStore } from "@/core/images/image-store.interface";
import { saveWithImage } from "@/core/images/save-with-image";
import type { Result } from "@/core/result";

import type { IconChange } from "../../domain/icon-change";

type IconUpdate = {
  ownerId: string;
  change: IconChange;
  findCurrent: () => Promise<Icon | null>;
};

function toImageChange(change: IconChange): ImageChange {
  if (change.kind === "keep") return change;
  if (change.kind === "upload") return { kind: "replace", image: change.image };
  return { kind: "remove" };
}

/** Igual que `saveWithImage`: `undefined` no toca el ícono y `null` lo quita. */
export function saveWithIcon(
  images: ImageStore,
  { ownerId, change, findCurrent }: IconUpdate,
  save: (icon: Icon | null | undefined) => Promise<Result<null>>,
): Promise<Result<null>> {
  return saveWithImage(
    images,
    {
      ownerId,
      change: toImageChange(change),
      findCurrent: async () => iconImagePath(await findCurrent()),
    },
    (path) => {
      if (change.kind === "preset") return save(change);
      return save(path == null ? path : { kind: "image", path });
    },
  );
}
