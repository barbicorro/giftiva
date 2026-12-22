import type { Icon } from "@/core/icons/icon";
import type { Result } from "@/core/lib/result";

import type { Category, CategoryInput } from "./category.entity";

export interface CategoriesRepository {
  findAll(): Promise<Category[]>;
  findIcon(id: string): Promise<Icon | null>;
  create(input: CategoryInput): Promise<Result<null>>;
  update(id: string, input: CategoryInput): Promise<Result<null>>;
  /** Sus regalos no se borran: quedan sin categoría. */
  delete(id: string): Promise<Result<null>>;
}
