import { sessionRoute } from "@/core/lib/api/read-route";
import { createCategoriesModule } from "@/modules/categories/categories.module";

export const GET = sessionRoute(({ db }) =>
  createCategoriesModule(db).listCategories(),
);
