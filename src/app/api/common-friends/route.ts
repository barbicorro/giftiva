import { createUsersModule } from "@/modules/users/users.module";

import { ownerRoute } from "../../_server/read-route";

export const GET = ownerRoute(({ db }, ownerId) =>
  createUsersModule(db).listCommonFriendIds(ownerId),
);
