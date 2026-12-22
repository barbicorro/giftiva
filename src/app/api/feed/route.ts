import { parseActivityCursor } from "@/modules/feed";
import { createFeedModule } from "@/modules/feed/feed.module";

import { readRoute } from "../../_server/read-route";

export const GET = readRoute(parseActivityCursor, ({ db, viewerId }, before) =>
  createFeedModule(db).listActivity({ viewerId, before }),
);
