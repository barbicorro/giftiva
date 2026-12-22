import { sessionRoute } from "@/core/api/read-route";
import { createUsersModule } from "@/modules/users/users.module";

export const GET = sessionRoute(({ db }) => createUsersModule(db).listUsers());
