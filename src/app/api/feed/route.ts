import { readRoute } from "@/core/lib/api/read-route";
import { parseActivityCursor } from "@/modules/feed";
import { createFeedModule } from "@/modules/feed/feed.module";

export const GET = readRoute(parseActivityCursor, ({ db, viewerId }, before) =>
  createFeedModule(db).listActivity({ viewerId, before }),
);
