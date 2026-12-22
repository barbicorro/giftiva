import { createCategoriesModule } from "@/modules/categories/categories.module";

import { sessionRoute } from "../../_server/read-route";

export const GET = sessionRoute(({ db }) =>
  createCategoriesModule(db).listCategories(),
);
