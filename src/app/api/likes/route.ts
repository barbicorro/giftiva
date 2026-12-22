import { createLikesModule } from "@/modules/likes/likes.module";

import { ownerRoute } from "../../_server/read-route";

export const GET = ownerRoute(({ db }, ownerId) =>
  createLikesModule(db).listLikes(ownerId),
);
