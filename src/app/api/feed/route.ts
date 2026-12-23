import { parseCursor } from "@/core/pagination/cursor.schema";
import { createFeedModule } from "@/modules/feed/feed.module";

import { readRoute } from "../../_server/read-route";

export const GET = readRoute(parseCursor, ({ db, viewerId }, before) =>
  createFeedModule(db).listActivity({ viewerId, before }),
);
