import { ownerRoute } from "@/core/lib/api/read-route";
import { createLikesModule } from "@/modules/likes/likes.module";

export const GET = ownerRoute(({ db }, ownerId) =>
  createLikesModule(db).listLikes(ownerId),
);
