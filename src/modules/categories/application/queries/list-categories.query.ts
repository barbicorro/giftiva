import type { CategoriesRepository } from "../../domain/categories-repository.interface";
import type { Category } from "../../domain/category.entity";

type Deps = { categories: CategoriesRepository };

export const listCategories = ({ categories }: Deps): Promise<Category[]> =>
  categories.findAll();
