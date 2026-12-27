import {
  createGiftsModule,
  parseProductLink,
} from "@/modules/gifts/gifts.module";

import { readRoute } from "../../_server/read-route";

export const GET = readRoute(parseProductLink, ({ db }, url) =>
  createGiftsModule(db).readProduct(url),
);
