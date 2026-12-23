import {
  createGiftsModule,
  parseGiftsPage,
} from "@/modules/gifts/gifts.module";

import { readRoute } from "../../_server/read-route";

export const GET = readRoute(parseGiftsPage, ({ db }, input) =>
  createGiftsModule(db).listGifts(input),
);
