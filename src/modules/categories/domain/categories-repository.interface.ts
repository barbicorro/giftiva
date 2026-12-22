import type { Category } from "./category.entity";

export interface CategoriesRepository {
  findAll(): Promise<Category[]>;
}
