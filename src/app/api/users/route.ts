import { createUsersModule } from "@/modules/users/users.module";

import { sessionRoute } from "../../_server/read-route";

export const GET = sessionRoute(({ db }) => createUsersModule(db).listUsers());
