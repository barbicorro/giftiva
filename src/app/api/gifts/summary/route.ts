import { createGiftsModule } from "@/modules/gifts/gifts.module";

import { ownerRoute } from "../../../_server/read-route";

export const GET = ownerRoute(({ db }, ownerId) =>
  createGiftsModule(db).summarizeGifts(ownerId),
);
