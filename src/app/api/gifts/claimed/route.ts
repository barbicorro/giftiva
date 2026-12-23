import { createGiftsModule } from "@/modules/gifts/gifts.module";

import { sessionRoute } from "../../../_server/read-route";

export const GET = sessionRoute(({ db, viewerId }) =>
  createGiftsModule(db).listClaimedGifts(viewerId),
);
