import { ownerRoute } from "@/core/lib/api/read-route";
import { createGiftsModule } from "@/modules/gifts/gifts.module";

export const GET = ownerRoute(({ db }, ownerId) =>
  createGiftsModule(db).listGifts(ownerId),
);
