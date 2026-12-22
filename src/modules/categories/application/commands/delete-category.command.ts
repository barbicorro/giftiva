import { iconImagePath } from "@/core/icons/icon";
import { deleteWithImage } from "@/core/images/delete-with-image";
import type { ImageStore } from "@/core/images/image-store.interface";
import type { Result } from "@/core/lib/result";

import type { CategoriesRepository } from "../../domain/categories-repository.interface";

type Deps = { categories: CategoriesRepository; images: ImageStore };

export const deleteCategory = (
  { categories, images }: Deps,
  id: string,
): Promise<Result<null>> =>
  deleteWithImage(images, {
    findCurrent: async () => iconImagePath(await categories.findIcon(id)),
    remove: () => categories.delete(id),
  });
