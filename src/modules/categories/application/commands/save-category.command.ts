import type { IconChange } from "@/core/icons/icon";
import { saveWithIcon } from "@/core/icons/save-with-icon";
import type { ImageStore } from "@/core/images/image-store.interface";
import type { Result } from "@/core/lib/result";

import type { CategoriesRepository } from "../../domain/categories-repository.interface";

export type SaveCategoryInput = {
  id: string | null;
  ownerId: string;
  name: string;
  icon: IconChange;
};

type Deps = { categories: CategoriesRepository; images: ImageStore };

export function saveCategory(
  { categories, images }: Deps,
  { id, ownerId, name, icon }: SaveCategoryInput,
): Promise<Result<null>> {
  const findCurrent = async () => (id ? categories.findIcon(id) : null);
  return saveWithIcon(
    images,
    { ownerId, change: icon, findCurrent },
    (next) => {
      const input = { name, icon: next };
      return id ? categories.update(id, input) : categories.create(input);
    },
  );
}
